/* Bách Niên Thế Gia · 7.0.0-d.1.5.75 · NỘI DUNG CÒN TRỐNG (đợt 3 của danh sách việc còn lại, chủ dự án 30/11 "làm đi").
   (1) Chuyện riêng cho tám tiểu quốc, đúng địa hình từng nước, chỉ ra khi nhà đang ở nước ấy; người được giúp có thể quay lại.
   (2) Sau khi làm phò mã tiểu quốc.
   (3) Gia nhập sơn trại, hội giáo, danh môn có thật trên bản đồ (S.fz): được mời khi đã thân, có bổn phận, thăng bậc, bị phát giác, xin rút.
   Chuyện của từng thành khác ngoài Thiên Kinh chưa viết, chờ chủ dự án chơi Thiên Kinh rồi góp ý. */
(function(){
const natNha=()=>{try{const s=window.BNTG.S();return window.D.PROV[s.loc.p].nat}catch(e){return 'trieu'}};
window.EVF.push(G=>{
const {R,pick,chance,fx,esc}=G;
const S=()=>G.S();const m=v=>G.mm(v);const FM=v=>G.fmtMoney(v);const N=c=>esc(c.given);
const T=d=>d&&d.npc?G.tie.get(d.npc):null;const nm=n=>esc(n.n);
const tra=(ten,v)=>`<span class="fx"><span class="${v>=0?'up':'down'}">${ten} ${v>=0?'+':'−'}${Math.abs(v)}</span></span>`;
const KQ=(c,n,v,them,why)=>{if(n)G.tie.rel(n,v,why||'chuyện đã qua');return fx(c,Object.assign({},them,n?{qh:[n.n,v]}:{}))};
const nuocTen=()=>{const v=S().vq&&S().vq[natNha()];return v?v.ten:'nước này'};
const tra_tien=(l,v,x)=>Object.assign({l:`${l} (${FM(m(v))})`,c:()=>G.money()>=m(v)},x);
/* ---------- (1) chuyện của tám nước ---------- */
const ra=[];
/* mỗi chuyện: nước, id, tên, tả người, tuổi, lời kể, ba cách xử. giup: cách xử khiến người ấy nhớ ơn rồi quay lại */
function nuocEv(o){ra.push({id:o.id,t:o.t,k:'Tiểu quốc',age:o.age||[18,62],w:o.w||0.7,pcd:360,cd:96,tags:{},tier:o.gt||[0,6], /* d.1.5.78 (chủ dự án 2/12: "chuyện gì cũng phải hợp luật gia thế"): chuyện đầu tư lớn khóa theo bậc */
  c:c=>natNha()===o.nat&&!c.away&&c.dead==null,
  x:(c,d)=>{const n=G.tie.ensure(c,{key:o.id+'_'+c.id,g:o.g||'nam',vai:['quen'],nghe:o.nghe,age:R(o.tuoi[0],o.tuoi[1]),main:o.main||'eq',tier:o.tier==null?1:o.tier,rel:R(0,8),why:o.t.toLowerCase()});d.npc=n.id;return o.x(c,n)},
  o:(c,d)=>{const n=T(d);if(!n)return [{l:'Cho qua',f:()=>''}];return o.o(c,n,d,(thang)=>{if(n&&chance(thang||0.7))G.later(c,'vqn_nho_on',R(24,60),{npc:n.id,qua:o.on,nat:o.nat})})}})}
/* Bắc: thảo nguyên */
nuocEv({id:'vqn_bac_hoi_ngua',nat:'lang_bo',t:'Hội ngựa trên thảo nguyên',nghe:'người nuôi ngựa du mục',tuoi:[35,60],main:'vo',on:'ngua',
 x:(c,n)=>`Hội ngựa mùa hạ của ${esc(nuocTen())} mở giữa đồng cỏ. ${nm(n)}, ${esc(n.nghe)}, dắt tới một con ngựa non gầy, nói nó là giống quý nhưng nhà đang cần tiền, ai biết nhìn thì sẽ thấy.`,
 o:(c,n,d,nho)=>[tra_tien('Mua con ngựa, trả đúng giá giống quý',16,{r:[{tri:0.7,duyen:0.6},52],y:cc=>{nho(0.8);return 'Nuôi được một năm, ngựa lớn thành tuấn mã, nhiều người hỏi mua.'+KQ(cc,n,22,{money:m(30)-m(16),fame:5})},n:cc=>'Ngựa vẫn chỉ là ngựa gầy.'+KQ(cc,n,12,{money:-m(16),tam:-3})}),
  {l:'Xin cưỡi thử trong cuộc đua cuối hội',r:[{vo:1,suc:0.7},58],y:cc=>'Về trong tốp đầu, cả bãi cỏ reo hò.'+KQ(cc,n,16,{fame:7,vo:2,tam:8}),n:cc=>'Ngã ngựa giữa đường đua, may chỉ trẹo vai.'+KQ(cc,n,4,{suc:-14,tam:-4})},
  {l:'Giúp người ấy chữa móng cho ngựa, không mua',f:cc=>{nho(0.6);return 'Ngựa đỡ đau chân. Người du mục mời uống sữa ngựa đến tối.'+KQ(cc,n,20,{eq:2,tam:5})}}]});
nuocEv({id:'vqn_bac_tuyet',nat:'lang_bo',t:'Bão tuyết trắng đồng',nghe:'người đàn bà chăn cừu góa chồng',g:'nữ',tuoi:[28,52],on:'long',
 x:(c,n)=>`Bão tuyết vùi cả đồng cỏ, gia súc chết rét hàng đàn. ${nm(n)}, ${esc(n.nghe)}, đập cửa nhà ${N(c)} xin cỏ khô và chỗ cho bầy cừu còn lại.`,
 o:(c,n,d,nho)=>[tra_tien('Cho cả cỏ khô lẫn chuồng trú',12,{ax:{rong:4},f:cc=>{nho(0.9);return 'Bầy cừu sống qua mùa rét.'+KQ(cc,n,30,{money:-m(12),cfame:2,tam:6})}}),
  {l:'Cùng người ấy đội tuyết đi tìm bầy lạc',r:[{suc:1,vo:0.5},56],y:cc=>{nho(0.8);return 'Lùa được cả bầy về trước khi trời tối.'+KQ(cc,n,24,{vo:1,fame:3,tam:5})},n:cc=>'Về tay không, người tê cóng.'+KQ(cc,n,10,{suc:-16,tam:-4})},
  {l:'Nhà mình cũng đang thiếu, đành từ chối',ax:{rong:-3},f:cc=>'Người đàn bà lặng lẽ quay vào màn tuyết.'+KQ(cc,n,-18,{tam:-6})}]});
/* Đông: đảo, biển */
nuocEv({id:'vqn_dong_dong_thuyen',gt:[2,6],nat:'van_dao',t:'Thợ đóng thuyền cầu vốn',nghe:'thợ cả xưởng đóng thuyền',tuoi:[40,62],main:'tri',on:'thuyen',
 x:(c,n)=>`${nm(n)}, ${esc(n.nghe)}, trải bản vẽ một kiểu thuyền đáy nhọn đi được gió ngược, xin ${N(c)} góp vốn đóng chiếc đầu tiên.`,
 o:(c,n,d,nho)=>[tra_tien('Góp vốn, ăn chia theo chuyến',30,{r:[{tri:0.9,duyen:0.5},56],y:cc=>{nho(0.8);return 'Thuyền hạ thủy đi nhanh hơn mọi thuyền trong vịnh, khách đặt kín.'+KQ(cc,n,24,{money:m(62)-m(30),fame:6})},n:cc=>'Thuyền thử nghiêng giữa vịnh, phải đóng lại, vốn chìm một nửa.'+KQ(cc,n,8,{money:-m(18),tam:-6})}),
  {l:'Xem kỹ bản vẽ, góp ý chỗ chưa ổn',r:[{tri:1},62],y:cc=>{nho(0.5);return 'Người thợ giật mình: chỗ ấy đúng là sẽ nứt.'+KQ(cc,n,18,{tri:2,fame:2})},n:cc=>'Góp ý trật, người thợ cười cho qua.'+KQ(cc,n,-4,{tam:-2})},
  {l:'Giới thiệu người ấy với chủ buôn khác',f:cc=>'Người thợ cảm ơn, ôm bản vẽ đi.'+KQ(cc,n,6,{eq:1})}]});
nuocEv({id:'vqn_dong_chuoc',nat:'van_dao',t:'Người bị cướp biển giữ chuộc',nghe:'người vợ có chồng bị cướp biển bắt',g:'nữ',tuoi:[24,48],on:'ca',
 x:(c,n)=>`${nm(n)}, ${esc(n.nghe)}, quỳ trước cửa: bọn cướp ra hạn mười ngày nộp tiền chuộc, gom khắp làng chài vẫn thiếu.`,
 o:(c,n,d,nho)=>[tra_tien('Bù phần còn thiếu',20,{ax:{rong:5},f:cc=>{nho(0.9);return chance(0.85)?'Người chồng trở về, cả nhà đến lạy tạ.'+KQ(cc,n,36,{money:-m(20),fame:7,tam:8}):'Cướp nhận tiền rồi đòi thêm, người về thì đã mang tật.'+KQ(cc,n,20,{money:-m(20),tam:-5})}}),
  {l:'Đứng ra trình quan, xin thủy binh đi cứu',r:[{khau:0.8,fame:0.7},58],y:cc=>{nho(0.7);return 'Thủy binh vây đảo, cướp phải thả người.'+KQ(cc,n,26,{fame:9,eq:1})},n:cc=>'Quan nhận đơn rồi để đó.'+KQ(cc,n,4,{tam:-5})},
  {l:'Chuyện hung hiểm, không dám dính vào',f:cc=>'Người đàn bà gạt nước mắt đi sang nhà khác.'+KQ(cc,n,-14,{tam:-5})}]});
/* Nam: rừng, sông */
nuocEv({id:'vqn_nam_duoc_su',nat:'lam_quoc',t:'Bà thầy thuốc trong rừng',nghe:'bà lang người rừng',g:'nữ',tuoi:[52,70],main:'tri',on:'thuoc',
 x:(c,n)=>`${nm(n)}, ${esc(n.nghe)}, gùi lá thuốc xuống chợ. Bà nhìn sắc mặt ${N(c)} rồi bảo lam chướng đã ngấm, còn để lâu thì sinh bệnh.`,
 o:(c,n,d,nho)=>[tra_tien('Mua thuốc, uống đúng theo lời dặn',6,{f:cc=>{nho(0.5);return 'Uống hết thang, người nhẹ hẳn.'+KQ(cc,n,14,{money:-m(6),suc:R(6,12),tam:3})}}),
  {l:'Xin theo bà lên rừng học nhận mặt lá',r:[{tri:0.8,suc:0.6},55],y:cc=>{nho(0.7);return 'Một mùa theo bà, nhận được hơn trăm vị thuốc.'+KQ(cc,n,24,{tri:R(2,4),sk:{ky:2}})},n:cc=>'Rừng ẩm, muỗi độc, chưa học được gì đã phải về.'+KQ(cc,n,6,{suc:-12})},
  {l:'Cười cho là lời dọa để bán thuốc',f:cc=>chance(0.35)?'Vài tuần sau lên cơn sốt rét.'+KQ(cc,n,-8,{suc:-R(14,22),tam:-4}):'Chẳng có chuyện gì xảy ra.'+KQ(cc,n,-8,{})}]});
nuocEv({id:'vqn_nam_voi',nat:'lam_quoc',t:'Voi rừng về phá làng',nghe:'quản tượng già',tuoi:[48,68],main:'eq',on:'go',
 x:(c,n)=>`Một đàn voi rừng đêm nào cũng về giẫm nát nương và kho thóc. ${nm(n)}, ${esc(n.nghe)}, nói con đầu đàn bị tên cắm ở chân nên mới dữ, cần người cùng ông đi gỡ.`,
 o:(c,n,d,nho)=>[{l:'Theo ông vào rừng gỡ mũi tên',r:[{vo:0.6,eq:0.8,suc:0.5},60],y:cc=>{nho(0.9);return 'Mũi tên rút ra, đàn voi từ đó không về nữa.'+KQ(cc,n,30,{fame:10,eq:2,tam:6})},n:cc=>'Voi hoảng, quật gãy cành cây vào người.'+KQ(cc,n,12,{suc:-22,hpMax:-2,tam:-6})},
  tra_tien('Góp tiền cho dân thuê thợ săn đuổi voi',14,{ax:{rong:2},f:cc=>'Voi bị đuổi đi, nhưng vài tháng lại quay về.'+KQ(cc,n,4,{money:-m(14),fame:3})}),
  {l:'Chỉ lo giữ kho nhà mình',f:cc=>chance(0.5)?'Nhà mình vô sự.'+KQ(cc,n,-6,{}):'Đàn voi ghé đúng kho nhà.'+KQ(cc,n,-6,{money:-m(18),tam:-6})}]});
/* Tây: sa mạc */
nuocEv({id:'vqn_tay_nguon_nuoc',gt:[2,6],nat:'sa_quoc',t:'Tranh nguồn nước ốc đảo',nghe:'người trông mương nước',tuoi:[36,60],on:'nuoc',
 x:(c,n)=>`Suối cạn dần, hai xóm trong ốc đảo cầm cuốc ra đầu mương. ${nm(n)}, ${esc(n.nghe)}, xin ${N(c)} đứng giữa trước khi có người đổ máu.`,
 o:(c,n,d,nho)=>[{l:'Đo lại dòng chảy, chia nước theo giờ cho từng xóm',r:[{tri:0.9,eq:0.7},58],y:cc=>{nho(0.8);return 'Lịch chia nước được khắc lên đá đầu mương, hai xóm cùng theo.'+KQ(cc,n,24,{fame:9,tri:1,eq:1})},n:cc=>'Tính lệch, cả hai xóm cùng kêu thiệt.'+KQ(cc,n,-4,{fame:-5,tam:-5})},
  tra_tien('Bỏ tiền đào thêm một giếng ngầm',28,{ax:{rong:4},f:cc=>{nho(0.9);return 'Giếng ra nước, từ đó hết cớ cãi nhau.'+KQ(cc,n,34,{money:-m(28),fame:10,cfame:4})}}),
  {l:'Không xen vào việc của người bản xứ',f:cc=>'Đêm ấy đầu mương có người bị đánh trọng thương.'+KQ(cc,n,-12,{tam:-4})}]});
nuocEv({id:'vqn_tay_lac_da',gt:[2,6],nat:'sa_quoc',t:'Đoàn lạc đà thiếu một vai',nghe:'trưởng đoàn lạc đà',tuoi:[34,56],main:'khau',tier:2,on:'hang',
 x:(c,n)=>`${nm(n)}, ${esc(n.nghe)}, sắp vượt sa mạc đổi hàng nhưng một người góp vốn bỏ giữa chừng. Ông ngỏ ý mời ${N(c)} thế vào.`,
 o:(c,n,d,nho)=>[tra_tien('Góp vốn, ở nhà chờ đoàn về',24,{r:[{duyen:1},58],y:cc=>{nho(0.6);return 'Ba tháng sau đoàn về đủ, hàng lãi gần gấp đôi.'+KQ(cc,n,18,{money:m(44)-m(24),tam:5})},n:cc=>'Bão cát vùi nửa số hàng.'+KQ(cc,n,6,{money:-m(18),tam:-6})}),
  {l:'Tự mình theo đoàn đi một chuyến',r:[{suc:0.9,tri:0.4,muu:0.5},56],y:cc=>{nho(0.7);return 'Vượt cát về tới, vừa có lãi vừa biết đường.'+KQ(cc,n,26,{money:m(22),vo:1,eq:2,fame:4})},n:cc=>'Lạc đoàn hai ngày giữa cát, được cứu khi đã kiệt sức.'+KQ(cc,n,10,{suc:-24,tam:-6})},
  {l:'Từ chối khéo',f:cc=>'Ông không nài, đi tìm người khác.'+KQ(cc,n,-2,{})}]});
/* bốn nước nhỏ */
nuocEv({id:'vqn_lieu_sam',nat:'lieu_quoc',t:'Củ sâm trong rừng tuyết',nghe:'lão đào sâm',tuoi:[55,72],main:'tri',on:'sam',
 x:(c,n)=>`${nm(n)}, ${esc(n.nghe)}, bị tuyết vùi nửa người bên bìa rừng, tay vẫn ôm chặt cái bọc vải đỏ.`,
 o:(c,n,d,nho)=>[{l:'Cõng ông về, sưởi ấm, không hỏi tới cái bọc',ax:{rong:3},f:cc=>{nho(0.9);return 'Ông tỉnh dậy, nhìn cái bọc còn nguyên rồi nhìn người cứu mình rất lâu.'+KQ(cc,n,32,{tam:6,cfame:2,duyen:2})}},
  tra_tien('Cứu ông rồi ngỏ ý mua củ sâm',18,{r:[{eq:0.9,khau:0.6},55],y:cc=>'Ông bằng lòng bán. Sâm đem về bồi bổ cả nhà.'+KQ(cc,n,10,{money:-m(18),suc:14,tam:4}),n:cc=>'Ông cho là thừa lúc người ta ngặt, ôm bọc bỏ đi.'+KQ(cc,n,-14,{tam:-3})}),
  {l:'Báo người trong vùng tới đưa ông đi',f:cc=>'Có người đến đưa ông về.'+KQ(cc,n,6,{})}]});
nuocEv({id:'vqn_lieu_cang_bang',gt:[1,6],nat:'lieu_quoc',t:'Thuyền kẹt trong băng',nghe:'chủ thuyền buôn lông thú',tuoi:[30,55],main:'khau',tier:2,on:'long',
 x:(c,n)=>`Vịnh đóng băng sớm, thuyền của ${nm(n)}, ${esc(n.nghe)}, kẹt ngoài cửa vịnh. Băng khép thêm ít ngày nữa là vỡ vỏ.`,
 o:(c,n,d,nho)=>[{l:'Cùng dân chài ra đục băng mở lối',r:[{suc:1,eq:0.4},55],y:cc=>{nho(0.8);return 'Thuyền lách được vào bến trước đêm băng cứng.'+KQ(cc,n,24,{fame:5,suc:-4,tam:5})},n:cc=>'Băng nứt, người sụt xuống nước lạnh.'+KQ(cc,n,12,{suc:-20,tam:-5})},
  tra_tien('Mua lại cả khoang lông với giá ép',12,{ax:{rong:-4,tv:2},f:cc=>'Lông đem bán lại được giá, nhưng người ta nhớ mặt kẻ ép mình.'+KQ(cc,n,-22,{money:m(22)-m(12),liem:-3,fame:-3})}),
  {l:'Chỉ đứng trên bờ xem',f:cc=>'Chiều hôm sau nghe tiếng vỏ thuyền vỡ.'+KQ(cc,n,-6,{tam:-3})}]});
nuocEv({id:'vqn_tuyet_chua',nat:'tuyet_vuc',t:'Đoàn hành hương qua đèo',nghe:'lạt ma già dẫn đoàn hành hương',tuoi:[55,74],main:'eq',tier:2,on:'kinh',
 x:(c,n)=>`${nm(n)}, ${esc(n.nghe)}, đưa đoàn người đi lạy từng bước lên chùa trên đỉnh đèo, ghé xin nước và chỗ nghỉ ở nhà ${N(c)}.`,
 o:(c,n,d,nho)=>[tra_tien('Đãi cả đoàn bữa nóng, biếu thêm lương khô',8,{ax:{rong:3},f:cc=>{nho(0.7);return 'Cả đoàn ngồi quanh bếp tụng kinh cầu an cho nhà.'+KQ(cc,n,24,{money:-m(8),tam:9,cfame:2})}}),
  {l:'Ở lại nghe ông giảng đến khuya',f:cc=>{nho(0.5);return 'Lời ông chậm mà thấm, bao nhiêu bực dọc lắng xuống.'+KQ(cc,n,18,{eq:2,tam:8})}},
  {l:'Chỉ chỗ lấy nước rồi đóng cửa',f:cc=>'Ông chắp tay cảm tạ, không phật lòng.'+KQ(cc,n,-3,{})}]});
nuocEv({id:'vqn_tuyet_bo',nat:'tuyet_vuc',t:'Đàn bò lông dài đổ bệnh',nghe:'người chủ đàn bò lông dài',tuoi:[32,58],on:'sua',
 x:(c,n)=>`${nm(n)}, ${esc(n.nghe)}, chạy sang: cả đàn đổ bệnh sau trận mưa đá, mất đàn thì nhà không qua nổi mùa đông.`,
 o:(c,n,d,nho)=>[{l:'Cùng thức mấy đêm, cách ly con bệnh',r:[{tri:0.8,suc:0.6},55],y:cc=>{nho(0.9);return 'Giữ được quá nửa đàn.'+KQ(cc,n,28,{tri:1,fame:4,suc:-4})},n:cc=>'Bệnh lan nhanh hơn tay người.'+KQ(cc,n,12,{suc:-10,tam:-5})},
  tra_tien('Cho vay mua lại bê giống',15,{ax:{rong:3},f:cc=>{nho(0.8);return 'Người ấy ghi nợ lên mảnh da, buộc vào cột nhà mình.'+KQ(cc,n,30,{money:-m(15),cfame:2})}}),
  {l:'Khuyên mổ bán sớm kẻo mất trắng',f:cc=>'Người ấy làm theo, mắt đỏ hoe.'+KQ(cc,n,-4,{eq:1,tam:-3})}]});
nuocEv({id:'vqn_huong_lai_buon',gt:[1,6],nat:'huong_dao',t:'Mùa quế và người lái buôn ngoại quốc',nghe:'người trồng quế bị ép giá',tuoi:[35,60],on:'que',
 x:(c,n)=>`Lái buôn tóc đỏ từ phương Tây ghé bến, mua quế bằng thứ cân lạ. ${nm(n)}, ${esc(n.nghe)}, ngờ cân gian mà không biết cãi sao.`,
 o:(c,n,d,nho)=>[{l:'Đem quả cân nhà mình ra đối với cân của họ',r:[{tri:1,khau:0.7},55],y:cc=>{nho(0.8);return 'Cân họ nhẹ mất hai phần mười. Cả bến được tính lại.'+KQ(cc,n,26,{fame:9,tri:1})},n:cc=>'Họ cười, nhổ neo sang bến khác. Mùa ấy quế ế.'+KQ(cc,n,-6,{fame:-3,tam:-4})},
  tra_tien('Mua hết quế theo giá phải chăng, tự tìm mối',20,{r:[{khau:0.8,duyen:0.7},58],y:cc=>{nho(0.7);return 'Tìm được mối từ đất liền, lãi khá.'+KQ(cc,n,22,{money:m(36)-m(20),fame:3})},n:cc=>'Quế để lâu bay hương.'+KQ(cc,n,14,{money:-m(10),tam:-5})}),
  {l:'Học vài tiếng của họ, đứng ra làm thông ngôn',r:[{tri:0.7,eq:0.9},62],y:cc=>'Hai bên hiểu nhau, mình được chia hoa hồng.'+KQ(cc,n,12,{money:m(10),eq:2,tri:1}),n:cc=>'Nói trật một chữ, đôi bên nổi giận.'+KQ(cc,n,-8,{tam:-4})}]});
nuocEv({id:'vqn_huong_gio_mua',nat:'huong_dao',t:'Gió mùa trái tiết',nghe:'lão ngư xem gió',tuoi:[56,74],main:'tri',on:'ca',
 x:(c,n)=>`${nm(n)}, ${esc(n.nghe)}, đi từng nhà bảo gió đổi sớm, trong ba ngày tới biển sẽ động dữ. Cả bến chẳng mấy người tin.`,
 o:(c,n,d,nho)=>[{l:'Đứng ra khuyên cả bến kéo thuyền lên bờ',r:[{khau:0.8,fame:0.8},55],y:cc=>{nho(0.8);return 'Bão tới đúng hẹn, không chiếc thuyền nào vỡ.'+KQ(cc,n,26,{fame:11,eq:1,cfame:3})},n:cc=>'Không mấy ai nghe. Bão qua, người ta tiếc đã muộn.'+KQ(cc,n,14,{tam:-5})},
  tra_tien('Lo chằng chống kỹ cho nhà mình',5,{f:cc=>'Gió giật suốt đêm, nhà vẫn đứng.'+KQ(cc,n,8,{money:-m(5),tam:2})}),
  {l:'Trời đang trong, chẳng việc gì phải lo',f:cc=>chance(0.45)?'Gió đổi hướng ra khơi, nhà chẳng hề gì. Lão ngư lắc đầu, bảo lần này mình gặp may.'+KQ(cc,n,-2,{}):'Đêm thứ ba gió ập tới, mái nhà bay mất một góc.'+KQ(cc,n,-6,{money:-m(14),tam:-6})}]});
nuocEv({id:'vqn_oc_nhac_cong',nat:'oc_quoc',t:'Người gảy đàn từ cuối con đường tơ',nghe:'nhạc công phiêu bạt',tuoi:[24,48],main:'mi',on:'dan',
 x:(c,n)=>`${nm(n)}, ${esc(n.nghe)}, ngồi bên giếng giữa chợ, gảy cây đàn cổ dài bằng cánh tay, người nghe đứng lặng quên cả mặc cả.`,
 o:(c,n,d,nho)=>[tra_tien('Mời về nhà ở trọ một mùa',9,{f:cc=>{nho(0.7);return 'Tối tối cả nhà ngồi nghe, trẻ con học lỏm được vài khúc.'+KQ(cc,n,22,{money:-m(9),tam:12,mi:1})}}),
  {l:'Xin học một khúc',r:[{mi:0.8,tri:0.5},55],y:cc=>{nho(0.5);return 'Học trọn được một khúc, ngón tay mềm hẳn.'+KQ(cc,n,18,{mi:3,eq:1,tam:6})},n:cc=>'Tay cứng, đàn đứt dây.'+KQ(cc,n,2,{tam:-2})},
  {l:'Thả mấy đồng vào nón rồi đi',f:cc=>'Tiếng đàn theo sau mãi tới cuối chợ.'+KQ(cc,n,3,{tam:2})}]});
nuocEv({id:'vqn_oc_mo_ngoc',nat:'oc_quoc',t:'Viên đá trong lòng suối cạn',nghe:'người thợ mài ngọc',tuoi:[38,62],main:'tri',on:'ngoc',
 x:(c,n)=>`${N(c)} nhặt được một hòn đá xỉn màu ở lòng suối cạn. ${nm(n)}, ${esc(n.nghe)}, cầm lên soi nắng, im lặng khá lâu.`,
 o:(c,n,d,nho)=>[tra_tien('Thuê người ấy mài thử',7,{r:[{duyen:1},60],y:cc=>{nho(0.6);return 'Lớp vỏ bong ra, bên trong là ngọc trong vắt.'+KQ(cc,n,16,{money:m(34)-m(7),fame:4,tam:8})},n:cc=>'Mài đến lõi vẫn chỉ là đá.'+KQ(cc,n,8,{money:-m(7),tam:-3})}),
  {l:'Bán nguyên hòn cho người ấy',r:[{khau:0.9},55],y:cc=>'Được giá khá cho một hòn đá chưa biết ruột.'+KQ(cc,n,6,{money:m(12),eq:1}),n:cc=>'Bán rẻ. Nửa năm sau nghe nói người thợ giàu lên.'+KQ(cc,n,-4,{money:m(3),tam:-6})},
  {l:'Biếu luôn người ấy',ax:{rong:3},f:cc=>{nho(0.9);return 'Người thợ ngẩn ra, cất hòn đá vào ngực áo.'+KQ(cc,n,28,{tam:3,duyen:2})}}]});
const QUA={ngua:'một con ngựa tốt đã thuần',long:'mấy tấm lông thú quý',thuyen:'phần lãi của ba chuyến thuyền',ca:'cá khô và ngọc trai nhặt được',thuoc:'một gói thuốc rừng bồi bổ',go:'một cây gỗ trầm',nuoc:'quả ngọt đầu mùa từ vườn được tưới',hang:'một kiện hàng từ bên kia sa mạc',sam:'củ sâm già nhất đời người ấy đào được',kinh:'chuỗi hạt gỗ đã tụng nhiều năm',sua:'một bọc bơ sữa và tấm thảm dệt tay',que:'mấy bó quế hảo hạng',dan:'khúc đàn đặt theo tên người trong nhà',ngoc:'một miếng ngọc đã mài'};
ra.push({id:'vqn_nho_on',t:'Người xứ lạ nhớ ơn',k:'Người quen',fixed:1,tags:{},
 x:(c,d)=>{const n=T(d);return n?`${nm(n)}, ${esc(n.nghe)}, tìm đến nhà ${N(c)} sau mấy năm, mang theo ${QUA[d.qua]||'món quà quê'}. Người ấy nói ơn năm nào chưa bao giờ quên.`:'Có người xứ lạ ghé thăm.'},
 o:(c,d)=>{const n=T(d);if(!n)return [{l:'Cho qua',f:()=>''}];const v=m(R(14,26));return [
  {l:'Nhận quà, giữ người ấy ở lại ăn bữa cơm',f:cc=>'Chuyện cũ chuyện mới kể đến khuya.'+KQ(cc,n,12,{money:v,tam:8,fame:3})},
  {l:'Chỉ nhận một phần cho phải phép',ax:{rong:2},f:cc=>'Người ấy càng thêm quý.'+KQ(cc,n,18,{money:Math.round(v/3),tam:6,cfame:2})},
  {l:'Xin người ấy chỉ bảo một nghề tay trái thay cho quà',f:cc=>'Mấy tháng học được không ít điều lạ ở xứ này.'+KQ(cc,n,14,{tri:R(1,3),eq:1,sk:{ky:2}})}]}});
/* ---------- (2) sau khi làm phò mã tiểu quốc ---------- */
const vuong=c=>{const f=c.flags&&c.flags.phoMaVq;const v=f&&S().vq&&S().vq[f.nat];return v?{f,v}:null};
const pmGoc=(id,t,x,o)=>ra.push({id,t,k:'Vương thất',fixed:1,tags:{},x:(c,d)=>{const z=vuong(c);return z?x(c,d,z):'Chuyện vương thất đã khép.'},o:(c,d)=>{const z=vuong(c);return z?o(c,d,z):[{l:'Cho qua',f:()=>''}]}});
const thanVo=(c,v)=>{const sp=G.spouseOf(c);if(sp){G.addRel(sp,c,v);return tra('Tình nghĩa vợ chồng',v)}return ''};
const noiQuan=(c,d)=>{const n=G.tie.ensure(c,{key:'noi_giam_vuong_phu_'+c.id,g:'nam',vai:['quen'],nghe:'quản sự vương phủ',age:R(38,60),main:'khau',tier:4,rel:R(0,10),why:'lo việc giữa vương phủ và nhà phò mã'});d.npc=n.id;return n};
pmGoc('vqpm_nep_nha','Nếp nhà vương phủ',(c,d,z)=>{const n=noiQuan(c,d);const sp=G.spouseOf(c);return `${nm(n)}, ${esc(n.nghe)}, đến nhắc: vương nữ về nhà chồng vẫn phải theo lễ vương phủ, gia nhân, cỗ bàn, y phục đều có lệ. ${sp?esc(sp.given):'Người vợ'} nghe mà không nói gì.`},
 (c,d)=>{const n=T(d);return [tra_tien('Sửa sang trong nhà theo đúng lệ vương phủ',45,{f:cc=>'Nhà cửa thêm bề thế, người ngoài nhìn vào kiêng nể.'+KQ(cc,n,18,{money:-m(45),cfame:12,fame:8})+thanVo(cc,4)}),
  {l:'Cùng vợ bàn, giữ lễ lớn, bỏ lệ vặt',r:[{eq:1,khau:0.6},56],y:cc=>'Vợ chồng đồng lòng, quản sự không có cớ bắt bẻ.'+KQ(cc,n,6,{eq:2,tam:6})+thanVo(cc,12),n:cc=>'Quản sự về tâu rằng phò mã coi thường lệ phủ.'+KQ(cc,n,-14,{fame:-8,tam:-5})},
  {l:'Nhà mình giữ nếp nhà mình',ax:{gan:3},f:cc=>'Câu ấy đến tai vương gia.'+KQ(cc,n,-18,{fame:-6,tam:3})+thanVo(cc,-8)}]});
pmGoc('vqpm_loi_noi','Vương gia nhờ lời',(c,d,z)=>{const n=noiQuan(c,d);return `${nm(n)}, ${esc(n.nghe)}, chuyển lời: trong triều đang bàn cắt bổng vương tộc, vương gia mong phò mã đứng ra nói giúp một tiếng giữa các nhà quyền quý.`},
 (c,d,z)=>{const n=T(d);return [{l:'Nhận lời, đi từng nhà vận động',r:[{khau:0.9,eq:0.7,fame:0.4},58],y:cc=>{return 'Việc cắt bổng gác lại. Vương gia ghi công.'+KQ(cc,n,22,{fame:15,cfame:8,money:m(20)})},n:cc=>'Lệnh vẫn ban ra, mình bị coi là phe cánh vương tộc.'+KQ(cc,n,-4,{fame:-12,tam:-6})},
  tra_tien('Không ra mặt, gửi lễ bù phần bổng bị cắt',35,{f:cc=>'Vương gia nhận lễ, không nói được mà cũng không trách.'+KQ(cc,n,8,{money:-m(35),tam:-2})}),
  {l:'Thưa rằng phò mã không được dự việc triều chính',ax:{tin:2},f:cc=>'Đúng lệ, nhưng vương gia lạnh mặt.'+KQ(cc,n,-16,{liem:3,fame:2,tam:-3})}]});
pmGoc('vqpm_phong_ham','Hàm phong cho phò mã',(c,d,z)=>{const n=noiQuan(c,d);return `${nm(n)}, ${esc(n.nghe)}, mang chỉ của ${esc(z.v.ten)} vương: phong cho ${N(c)} hàm Phò mã đô úy, kèm bổng lễ.`},
 (c,d)=>{const n=T(d);return [{l:'Bái nhận',f:cc=>{return `Từ nay ra vào vương phủ không phải trình thiếp.`+KQ(cc,n,12,{fame:30,cfame:14,money:m(40),tam:10})}},
  {l:'Xin chuyển ân điển cho con cháu được vào học trong phủ',ax:{rong:2},c:()=>G.alive().some(p=>G.inClan(p)&&G.age(p)>=6&&G.age(p)<=18),f:cc=>{const L=G.alive().filter(p=>G.inClan(p)&&G.age(p)>=6&&G.age(p)<=18);L.forEach(p=>{G.addStat(p,'tri',R(3,5));G.addStat(p,'eq',2)});return `${L.map(p=>esc(p.given)).join(', ')} được theo thầy trong vương phủ.`+tra('Trí tuệ của '+L.map(p=>esc(p.given)).join(', '),4)+KQ(cc,n,10,{cfame:10,tam:6})}}]});
/* ---------- thế gia tiểu quốc: nhà mình bị kéo vào giữa ---------- */
const giaNuoc=()=>{const v=S().vq&&S().vq[natNha()];return v&&v.gia?v.gia:[]};
const chuGia=(c,g,vai)=>G.tie.ensure(c,{key:'gia_'+natNha()+'_'+g.sur+'_'+g.chu.n,name:g.chu.n,g:g.chu.g||'nam',age:g.chu.age,vai:['quen'],nghe:'gia chủ '+g.sur+' Gia',tier:5,main:'khau',rel:R(0,10),why:vai,noHouse:1});
const theG=(g,v)=>{g.the=Math.max(5,Math.min(100,(g.the||50)+v))};
const gaoNuoc=['vqg_tranh_dat','vqg_ket_than'];
ra.push({id:'vqg_tranh_dat',t:'Hai thế gia tranh nhau',k:'Tiểu quốc',fixed:1,tags:{},
 x:(c,d)=>{const L=giaNuoc();if(L.length<2)return 'Chuyện hai nhà đã dàn xếp.';const a=pick(L);const b=L.find(z=>z!==a)||L[0];d.a=a.sur;d.b=b.sur;const na=chuGia(c,a,'tranh chấp với '+b.sur+' Gia'),nb=chuGia(c,b,'tranh chấp với '+a.sur+' Gia');d.npc=[na.id,nb.id];d.na=na.id;d.nb=nb.id;
  return `${esc(a.sur)} Gia và ${esc(b.sur)} Gia tranh nhau một bến sông dẫn vào ${esc(nuocTen())}, bên nào cũng nhờ ${N(c)} nói một lời. ${nm(na)} và ${nm(nb)} đều đã cho người mang thiếp tới. Nhà mình nay đủ lớn để lời nói có trọng lượng, cũng đủ lớn để bị cả hai nhớ.`},
 o:(c,d)=>{const L=giaNuoc();const a=L.find(z=>z.sur===d.a),b=L.find(z=>z.sur===d.b),na=G.tie.get(d.na),nb=G.tie.get(d.nb);if(!a||!b||!na||!nb)return [{l:'Cho qua',f:()=>''}];const r=(n,v)=>{G.tie.rel(n,v,'chuyện tranh bến sông');return {qh:[n.n,v]}};return [
  {l:'Mời cả hai ngồi một bàn, đề nghị chia bến theo mùa nước',r:[{eq:1,khau:0.8,tri:0.5},52],y:cc=>{theG(a,3);theG(b,3);G.tie.rel(nb,16,'chia bến');return `Hai nhà ký giấy chia bến, nhà mình giữ làm người làm chứng.`+fx(cc,Object.assign({fame:12,cfame:5,eq:1},r(na,16)))+fx(cc,{qh:[nb.n,16]})},n:cc=>{G.tie.rel(nb,-8,'phân xử hỏng');return 'Nói xong mới biết lệch: cả hai cùng cho là mình bị thiệt.'+fx(cc,Object.assign({fame:-6,tam:-5},r(na,-8)))+fx(cc,{qh:[nb.n,-8]})}},
  {l:`Đứng về ${a.sur} Gia`,ax:{tv:1},f:cc=>{theG(a,8);theG(b,-6);G.tie.rel(nb,-22,'đứng về bên kia');return `${nm(na)} ghi ơn, ${nm(nb)} ghi oán.`+fx(cc,Object.assign({money:m(R(10,24)),fame:3},r(na,24)))+fx(cc,{qh:[nb.n,-22]})}},
  {l:`Đứng về ${b.sur} Gia`,ax:{tv:1},f:cc=>{theG(b,8);theG(a,-6);G.tie.rel(na,-22,'đứng về bên kia');return `${nm(nb)} ghi ơn, ${nm(na)} ghi oán.`+fx(cc,Object.assign({money:m(R(10,24)),fame:3},r(nb,24)))+fx(cc,{qh:[na.n,-22]})}},
  tra_tien('Gửi lễ cân bằng cho cả hai, xin được đứng ngoài',16,{f:cc=>{G.tie.rel(na,3,'lễ cân bằng');G.tie.rel(nb,3,'lễ cân bằng');return 'Hai nhà nhận lễ, hiểu ý. Chuyện bến sông để họ tự giải quyết.'+fx(cc,{money:-m(16),eq:1})}})]}});
ra.push({id:'vqg_ket_than',t:'Thế gia ngỏ ý kết thông gia',k:'Hôn sự',fixed:1,tags:{},
 x:(c,d)=>{const L=giaNuoc();const co=G.alive().find(p=>G.inClan(p)&&G.inMain(p)&&!p.away&&!p.spouse&&G.age(p)>=17&&G.age(p)<=32);if(!L.length||!co)return 'Chuyện kết thân đã khép.';const g=pick(L);d.sur=g.sur;d.who=co.id;const n=chuGia(c,g,'ngỏ ý kết thông gia');d.npc=n.id;
  return `${nm(n)}, gia chủ ${esc(g.sur)} Gia, cho người sang nói: nhà họ có người xứng tuổi với ${esc(co.given)}, mong hai nhà kết thân. ${esc(g.sur)} Gia thế lớn ở ${esc(nuocTen())}, vinh thì cùng hưởng, họa thì cùng chịu.`},
 o:(c,d)=>{const L=giaNuoc();const g=L.find(z=>z.sur===d.sur),n=G.tie.get(d.npc),co=G.P(d.who);if(!g||!n||!co||co.dead!=null||co.spouse)return [{l:'Cho qua',f:()=>''}];const v=m(24);return [
  {l:`Nhận lời, lo lễ nạp trọng (${FM(v)})`,c:()=>G.money()>=v,ax:{tv:1},f:cc=>{const p=G.mkMatch(co,{age:G.age(co)+R(-3,3),up:3});p.surname=g.sur;p.g=co.g==='nam'?'nữ':'nam';p.famName=g.sur+' Gia';const _q1=(v);S().money-=_q1;const sp=G.mkSpouse(co,true,p);theG(g,4);G.tie.rel(n,26,'kết thông gia');return (`${esc(co.given)} và ${esc(sp?sp.given:'người ấy')} thành thân. Từ nay họ ${esc(S().surname)} là thông gia của ${esc(g.sur)} Gia.`+fx(cc,{fame:20,cfame:9,tam:6,qh:[n.n,26]}))+fx(cc,{quyDa:-_q1})}},
  {l:'Xin hoãn, nói người trẻ còn muốn lập thân trước',r:[{eq:1,khau:0.7},60],y:cc=>{G.tie.rel(n,6,'khéo từ chối');return 'Hai bên giữ lễ, cửa vẫn mở.'+fx(cc,{eq:1,qh:[n.n,6]})},n:cc=>{G.tie.rel(n,-12,'từ chối hôn sự');return 'Bị coi là chê nhà họ.'+fx(cc,{fame:-6,cfame:-3,qh:[n.n,-12]})}},
  {l:'Nhà mình không với tới nhà họ, xin từ',ax:{tin:1},f:cc=>{G.tie.rel(n,-2,'từ chối hôn sự');return 'Lời thật thà, người ta không giận.'+fx(cc,{tam:-1,qh:[n.n,-2]})}}]}});
/* ---------- (3) gia nhập sơn trại, hội giáo, danh môn ---------- */
const fzOf=d=>{const f=d&&d.fz&&window.BN_TL?window.BN_TL.lay(d.fz):null;return f&&!f.chet?f:null};
const chuTrai=(c,d,f)=>{const n=G.tie.ensure(c,{key:'fzc_'+f.id+'_'+f.chu.n,name:f.chu.n,g:f.chu.g,age:f.chu.age,vai:['quen'],nghe:window.BN_TL.goi(f,0).toLowerCase()+' '+f.n,tier:3,main:'vo',st:f.chu.st,rel:Math.max(0,Math.round(f.rel/2)),why:'đứng đầu '+f.n,noHouse:1});d.npc=n.id;return n};
const qhf=(f,v)=>{f.rel=Math.max(-100,Math.min(100,(f.rel||0)+v));return tra('Quan hệ với '+esc(f.n),v)};
const LOAI_NHAP={sontac:{ten:'sơn trại',bac:['đầu mục nhỏ','đầu mục','phó trại chủ']},hoigiao:{ten:'hội giáo',bac:['giáo chúng','hương chủ','hộ pháp']},danhmon:{ten:'danh môn',bac:['môn khách','giáo đầu','trưởng giáo đầu']}};
window.BN_NHAP=LOAI_NHAP;
const roi=c=>{delete c.flags.tln;c.flags.tlnNghi=S().t+180};
const trong=c=>{const z=c.flags&&c.flags.tln;if(!z)return null;const f=window.BN_TL&&window.BN_TL.lay(z.fz);return f&&!f.chet&&LOAI_NHAP[f.loai]?{z,f,L:LOAI_NHAP[f.loai]}:null};
const tlEv=(id,t,x,o)=>ra.push({id,t,k:'Thế lực',fixed:1,tags:{},x,o});
tlEv('tln_moi','Lời mời gia nhập',(c,d)=>{const f=fzOf(d);if(!f)return 'Người đưa thiếp đã đi mất.';const n=chuTrai(c,d,f);
  return `${nm(n)}, ${esc(n.nghe)}, ngỏ ý nhận ${N(c)} vào ${esc(f.n)}. ${f.loai==='sontac'?'Có phần chia, có người che đường, nhưng đã vào trại thì trên sổ quan là giặc.':f.loai==='hoigiao'?'Trong hội đỡ đần nhau lúc đau ốm, đổi lại năm nào cũng dâng hương hỏa. Triều đình không ưa những hội thế này.':'Được học võ trong trang, đổi lại năm nào cũng nộp lệ và phải ra mặt khi trang có việc.'}`},
 (c,d)=>{const f=fzOf(d),n=T(d);if(!f)return [{l:'Cho qua',f:()=>''}];return [
  {l:`Gia nhập ${f.n}`,ax:f.loai==='sontac'?{gan:3,thanh:-3}:{gan:1},f:cc=>{(S().cotDa=S().cotDa||{}).tln=1;cc.flags.tln={fz:f.id,bac:0,t:S().t,cong:0};if(n)G.tie.rel(n,18,'nhận vào '+f.n);G.log(`${G.nameOf(cc)} gia nhập ${f.n}.`,'gd');return `Uống chén rượu thề, từ nay là ${LOAI_NHAP[f.loai].bac[0]} của ${esc(f.n)}.`+qhf(f,18)+fx(cc,{tam:4,liem:f.loai==='sontac'?-8:0})}},
  {l:'Xin làm bạn bên ngoài, không ghi tên',r:[{khau:0.8,eq:0.6},52],y:cc=>{cc.flags.tlnNghi=S().t+120;return 'Người ta không ép, tình nghĩa còn nguyên.'+qhf(f,3)+fx(cc,{eq:1})},n:cc=>{cc.flags.tlnNghi=S().t+120;return 'Bị coi là khinh nhau.'+qhf(f,-12)+fx(cc,{tam:-3})}},
  {l:'Từ chối thẳng',f:cc=>{cc.flags.tlnNghi=S().t+180;return 'Thiếp gửi trả.'+qhf(f,-18)+fx(cc,{liem:2})}}]});
tlEv('tln_viec','Việc trong nhóm',(c,d)=>{const z=trong(c);if(!z)return 'Đã không còn trong nhóm.';d.fz=z.f.id;const n=chuTrai(c,d,z.f);
  return z.f.loai==='sontac'?`${nm(n)} gọi ${N(c)} lên trại: tuần sau có đoàn buôn qua đèo, ai cũng phải góp một tay.`:z.f.loai==='hoigiao'?`${nm(n)} cho người nhắn: tới kỳ hội lớn, ${N(c)} phải góp hương hỏa và đi khuyên thêm người vào hội.`:`${nm(n)} cho người nhắn: một trang khác tới khiêu khích, ${N(c)} phải ra mặt giữ tiếng cho ${esc(z.f.n)}.`},
 (c,d)=>{const z=trong(c),n=T(d);if(!z)return [{l:'Cho qua',f:()=>''}];const f=z.f;const cong=cc=>{if(cc.flags.tln)cc.flags.tln.cong=(cc.flags.tln.cong||0)+1};const bo={l:'Cáo bận, không đi',f:cc=>'Một lần vắng mặt, người ta ghi nhớ.'+qhf(f,-14)+fx(cc,{tam:-2})};
  const rutL={l:'Nhân đó ngỏ ý xin rút khỏi nhóm',f:cc=>{G.later(cc,'tln_xin_rut',R(1,3),{fz:f.id});return 'Lời đã nói ra, chờ người đứng đầu trả lời.'+qhf(f,-4)}};
  if(f.loai==='sontac')return [
   {l:'Cùng anh em xuống đèo chặn đoàn buôn',ax:{thanh:-5},r:[{vo:1,suc:0.5},55],y:cc=>{cong(cc);if(chance(0.18))G.later(cc,'tln_phat_giac',R(3,14),{fz:f.id});return 'Đoàn buôn bỏ hàng chạy. Phần chia nặng tay.'+qhf(f,8)+fx(cc,{money:m(R(14,30)),liem:-10,vo:1,fame:-4})},n:cc=>{G.later(cc,'tln_phat_giac',R(2,8),{fz:f.id});return 'Đoàn buôn có tiêu sư, chạy thoát cả người lẫn hàng, còn để lại thương tích.'+fx(cc,{suc:-22,tam:-6})}},
   {l:'Xin nhận việc canh trại, không xuống đường',r:[{khau:0.9,eq:0.5},55],y:cc=>'Được giữ trại, tay không nhuốm việc.'+qhf(f,-2),n:cc=>'Anh em chê nhát.'+qhf(f,-12)+fx(cc,{tam:-4})},bo,rutL];
  if(f.loai==='hoigiao')return [
   tra_tien('Góp hương hỏa thật hậu',14,{f:cc=>{cong(cc);return 'Tên được xướng đầu sổ công đức của hội.'+qhf(f,12)+fx(cc,{money:-m(14),tam:6})}}),
   {l:'Đi khuyên người quen vào hội',r:[{khau:0.9,mi:0.5},56],y:cc=>{cong(cc);if(chance(0.14))G.later(cc,'tln_phat_giac',R(4,18),{fz:f.id});return 'Có thêm mấy nhà theo.'+qhf(f,10)+fx(cc,{fame:3,khau:1})},n:cc=>{G.later(cc,'tln_phat_giac',R(2,10),{fz:f.id});return 'Có người đem chuyện mách quan.'+fx(cc,{fame:-6,tam:-4})}},bo,rutL];
  return [
   {l:'Ra sân tỉ thí giữ tiếng cho trang',r:[{vo:1,suc:0.5},58],y:cc=>{cong(cc);return 'Thắng gọn, tiếng trang càng vang.'+qhf(f,12)+fx(cc,{vo:R(2,3),fame:8})},n:cc=>'Thua giữa sân, nằm dưỡng cả tháng.'+qhf(f,2)+fx(cc,{suc:-18,vo:1,tam:-5})},
   {l:'Đứng ra nói lý để đôi bên khỏi động tay',r:[{khau:1,eq:0.7},58],y:cc=>{cong(cc);return 'Hai bên ngồi xuống uống trà.'+qhf(f,8)+fx(cc,{eq:2,fame:4})},n:cc=>'Bị cho là sợ đánh.'+qhf(f,-8)+fx(cc,{fame:-3})},bo,rutL]});
tlEv('tln_thang','Được cất nhắc',(c,d)=>{const z=trong(c);if(!z)return 'Đã không còn trong nhóm.';d.fz=z.f.id;const n=chuTrai(c,d,z.f);return `${nm(n)} nói trước mặt mọi người: ${N(c)} đã mấy phen góp sức, nay cất lên làm ${z.L.bac[Math.min(2,z.z.bac+1)]}.`},
 (c,d)=>{const z=trong(c);if(!z)return [{l:'Cho qua',f:()=>''}];return [
  {l:'Nhận chức',f:cc=>{const t=cc.flags.tln;t.bac=Math.min(2,t.bac+1);t.cong=0;return `Từ nay là ${z.L.bac[t.bac]} của ${esc(z.f.n)}.`+qhf(z.f,8)+fx(cc,{fame:z.f.loai==='danhmon'?10:2,eq:1,tam:6})}},
  {l:'Xin nhường người khác',f:cc=>{if(cc.flags.tln)cc.flags.tln.cong=0;return 'Lời từ chối khiêm nhường được lòng anh em.'+qhf(z.f,4)+fx(cc,{eq:2})}}]});
tlEv('tln_phat_giac','Quan phủ dò tới',(c,d)=>{const z=trong(c);const f=z?z.f:fzOf(d);if(!f)return 'Chuyện cũ không còn ai nhắc.';d.fz=f.id;return `Nha dịch đang dò hỏi quanh vùng về những người đi lại với ${esc(f.n)}. Tên ${N(c)} đã bị nhắc tới.`},
 (c,d)=>{const f=fzOf(d);if(!f)return [{l:'Cho qua',f:()=>''}];const toi=f.loai==='sontac'?'cuop':null;
  const bat=cc=>{roi(cc);if(toi){G.law.case(cc,'cuop_duong',{ctx:`${cc.given} bị bắt vì theo ${f.n}`,ev:70});return 'Bị giải ra công đường. '}G.cf(-8,'Có người trong nhà bị bắt vì theo '+f.n);return `Bị bắt giam mấy tháng, đánh trượng rồi mới cho về.`+tra('Danh vọng gia tộc',-8)+fx(cc,{suc:-R(14,26),fame:-18,tam:-12,money:-m(20)})};
  return [
  tra_tien('Lo lót nha dịch cho chuyện chìm',18,{r:[{khau:0.7,muu:0.7},52],y:cc=>'Tên được gạch khỏi tờ trình.'+fx(cc,{money:-m(18),liem:-4}),n:cc=>'Tiền mất mà vẫn bị giải đi. '+bat(cc)+fx(cc,{money:-m(18)})}),
  {l:'Lánh đi một thời gian',r:[{muu:0.8,suc:0.4},55],y:cc=>{cc.busyUntil=S().t+8;return 'Lánh ở nhà người quen xa tám tháng, về thì chuyện đã nguội.'+fx(cc,{tam:-6})},n:cc=>'Bị chặn giữa đường. '+bat(cc)},
  {l:'Ra trình quan, xin tự rút khỏi nhóm',ax:{tin:2},f:cc=>{roi(cc);G.cf(-3,'Người nhà từng đi lại với '+f.n);return 'Thành khẩn nên chỉ bị phạt tiền và răn đe.'+tra('Danh vọng gia tộc',-3)+qhf(f,-30)+fx(cc,{money:-m(12),fame:-6,liem:4})}}]});
tlEv('tln_xin_rut','Đường lui',(c,d)=>{const z=trong(c);if(!z)return 'Đã không còn trong nhóm.';d.fz=z.f.id;const n=chuTrai(c,d,z.f);return `Mấy năm trong ${esc(z.f.n)}, ${N(c)} bắt đầu nghĩ tới đường lui. ${nm(n)} nhìn ra, hỏi thẳng còn muốn ở hay đi.`},
 (c,d)=>{const z=trong(c),n=T(d);if(!z)return [{l:'Cho qua',f:()=>''}];const f=z.f;return [
  {l:'Ở lại',f:cc=>'Chén rượu thề được rót lại.'+qhf(f,6)+fx(cc,{tam:2})},
  tra_tien('Dâng lễ tạ, xin rút trong êm đẹp',16,{f:cc=>{roi(cc);if(n)G.tie.rel(n,-4,'xin rút khỏi '+f.n);return 'Lễ nhận rồi, người cũng để cho đi.'+qhf(f,-6)+fx(cc,{money:-m(16),tam:6})}}),
  {l:'Bỏ đi không một lời',ax:{gan:2},r:[{muu:0.7,duyen:0.7},f.loai==='sontac'?64:45],y:cc=>{roi(cc);return 'Đi êm, không ai đuổi theo.'+qhf(f,-24)+fx(cc,{tam:5})},n:cc=>{roi(cc);return 'Bị người trong nhóm chặn đường dạy cho một trận.'+qhf(f,-36)+fx(cc,{suc:-R(18,30),money:-m(10),tam:-10})}}]});
return ra;
});
/* ---------- khi nào chuyện xảy ra ---------- */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const {R,chance,pick,alive,inClan,P,head,enqueue,age}=X;
X.yearly.push(function(){const s=X.S;if(!s||s.over||!head())return;
  const cho=(id,cid)=>s.queue.some(q=>q.ev===id&&q.cid===cid);const goi=(c,id,data)=>{if(!cho(id,c.id))enqueue('ev',c.id,{ev:id,data:data||{}})};
  const TL=window.BN_TL;
  alive().forEach(c=>{if(!inClan(c))return;const f=c.flags;const a=age(c);
    /* phò mã tiểu quốc: ba chuyện theo thứ tự, cách nhau vài năm */
    if(f.phoMaVq&&!c.away){const z=f.phoMaVq;const sp=c.spouse?P(c.spouse):null;if(sp&&sp.dead==null){const y=(s.t-z.t)/12;const B=z.buoc||0;
      const L=['vqpm_nep_nha','vqpm_loi_noi','vqpm_phong_ham'];const moc=[1,3,6];const co=s.cotDa&&s.cotDa.phoma; /* cốt truyện: một người một lần mỗi ván */
      if(B<3&&y>=moc[B]&&(!co||co===c.id)&&chance(0.6)){(s.cotDa=s.cotDa||{}).phoma=c.id;z.buoc=B+1;goi(c,L[B],{})}}}
    /* thế gia tiểu quốc: nhà từ Hương thân bị kéo vào giữa */
    if(natNha()!=='trieu'&&c.id===X.S.head&&(s.vqgT||0)<=s.t&&X.EC.tierIdx()>=3&&chance(0.08)){s.vqgT=s.t+72;goi(c,pick(['vqg_tranh_dat','vqg_ket_than']),{})}
    /* đang trong nhóm */
    if(f.tln&&TL){const g=TL.lay(f.tln.fz);if(!g||g.chet){delete f.tln;X.log(`Nhóm mà ${c.given} theo đã tan, đường ai nấy đi.`,'gd');return}
      if(a>60||c.job==='quan'||c.job==='quan_ngu'){delete f.tln;X.log(`${c.given} rời ${g.n}.`,'gd');return}
      if(g.loai==='danhmon'){const v=1+f.tln.bac;X.EC.addStat(c,'vo',v)}
      if(g.loai==='sontac'){const v=X.mm(2*(1+f.tln.bac));c.purse=(c.purse||0)+v}
      if(g.loai==='hoigiao'){X.EC.addStat(c,'tam',3);if(c.suc<60)X.EC.addStat(c,'suc',5)}
      if((f.tln.cong||0)>=3&&f.tln.bac<2){goi(c,'tln_thang',{});return}
      if(s.t-f.tln.t>=60&&(f.tln.rut||0)<=s.t&&chance(0.12)){f.tln.rut=s.t+96;goi(c,'tln_xin_rut',{});return}
      if(!c.away&&chance(0.45))goi(c,'tln_viec',{});return}
    /* được mời: sơn trại, hội giáo, danh môn ở đúng nơi đang ở, đã thân từ 30 */
    if(TL&&!(s.cotDa&&s.cotDa.tln)&&!c.away&&a>=16&&a<=45&&!['quan','quan_ngu','vua','nguy'].includes(c.job)&&(f.tlnNghi||0)<=s.t&&(s.tlnT||0)<=s.t&&X.S.loc){
      const L=TL.o(s.loc.p).filter(g=>['sontac','hoigiao','danhmon'].includes(g.loai)&&(g.rel||0)>=30);
      if(L.length&&chance(0.12)){const g=pick(L);if(g.loai!=='danhmon'||c.vo>=40){s.tlnT=s.t+60;f.tlnNghi=s.t+120;goi(c,'tln_moi',{fz:g.id})}}}})
});
});
})();
