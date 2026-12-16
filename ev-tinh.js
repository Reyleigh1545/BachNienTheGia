/* Bách Niên Thế Gia v4 · tình duyên, thông gia, xuất giá, con nuôi, mang thai, chuyện trong nhà, gia chủ phân xử, hộ ở riêng
   pair: hàm (o,c) chọn người thứ hai trong nhà; d.oid là id người đó */
window.EVF.push(G=>{
const {R,pick,chance,fx,esc,age,married,spouseOf,kidsOf,alive}=G;
const S=()=>G.S();
const m=v=>G.mm(v);
const N=c=>esc(c.given);
const NM=c=>esc(G.nameOf(c));
const O=d=>G.P(d.oid);
const nx=(c,id,a,b,d)=>{G.later(c,id,R(a,b),d);return ''};
const A=o=>Object.assign({arc:1,k:'Cốt truyện'},o);
const ST=o=>Object.assign({once:1,k:'Mở đầu cốt truyện',w:0.7,cd:24},o);
const single=c=>!married(c)&&!c.left;
const sib=(a,b)=>a.parents.length&&b.parents.length&&a.parents.some(p=>b.parents.includes(p));
/* v6.3.2: người trong tình duyên có chỉ số và nghề theo địa vị; nhà quyền thế (lift 30 trở lên) và nhân vật có tên là người trong cốt truyện: giỏi hơn, có tài riêng */
const lover=(c,lift,o)=>{if(!o&&c.flags.lvP&&G.S().t-c.flags.lvP._t<=60)return c.flags.lvP;const p=lover0(c,lift,o);if(!o){p._t=G.S().t;c.flags.lvP=p}return p};
const lover0=(c,lift,o)=>G.mkMatch(c,Object.assign({age:Math.max(16,age(c)+R(-4,2)),up:Math.max(-1,Math.min(3.5,(lift-G.tierIdx()*4)/8)),story:lift>=30?1:0},o||{}));
const THUONG=c=>c.g==='nam'?{surname:'Thương',given:'Tâm Từ',main:'mi',traits:['khuynhthanh','phongnha'],min:{mi:84,tri:74,eq:70},job:'noi'}:{surname:'Thương',given:'Cảnh Hành',main:'tri',traits:['thongminh','muusi'],min:{tri:84,vo:70,eq:70,mi:72},job:'hiep',lv:1};
const LACNHAN={surname:'Lạc',given:'Nhạn',g:'nữ',main:'mi',story:1,traits:['duyendang','phongnha'],min:{mi:88,tri:74,eq:72},job:'nghe',lv:2};
const marry=(c,p,free)=>{G.mkSpouse(c,free,p);delete c.flags.lvP;return ''};
const ta=c=>c.g==='nam'?'nàng':'chàng';
const fit=(c,need)=>G.tierIdx()>=need.t||c.fame+S().fame*0.2>=need.f||(c.tuoc||0)>0||c.job==='quan'&&c.lv>=need.q||c.degree>=need.d;
return [
/* ================= TÌNH DUYÊN THƯỜNG ================= */
{id:'tinh_hoi_xuan',t:'Gặp gỡ ngày hội',k:'Tình duyên',sea:['xuan'],age:[16,30],c:single,w:1.2,
 x:c=>{const p=c.g==='nam'?'một cô gái áo tứ thân':'một chàng trai thư sinh';return `Hội đình, ${N(c)} vô tình va phải ${p}. Hai người nhìn nhau, đỏ mặt.`},
 o:[{l:'Mạnh dạn làm quen',r:[{mi:1,eq:0.6},55],y:c=>{const p=lover(c,G.tierIdx()*4);c.flags.yeu={n:G.nameOf(p),t:S().t};return `Người ấy là ${esc(G.nameOf(p))}, nhà ở làng bên. Hẹn gặp lại.`+fx(c,{tam:8})+nx(c,'tinh_hoi_xuan_b',3,8,{p:'quen'})},n:c=>'Người ta e thẹn bỏ chạy.'+fx(c,{tam:-3})},
    {l:'Hát đối đáp để tỏ tình',r:[{mi:0.6,tri:0.6},60],y:c=>'Câu hát qua lại làm cả hội vỗ tay.'+fx(c,{fame:2,tam:8})+nx(c,'tinh_hoi_xuan_b',3,8,{p:'hat'}),yy:c=>'Duyên trời định! Người kia nhận lời ngay giữa hội.'+marry(c,lover(c,G.tierIdx()*4+8),true)+fx(c,{fame:6,tam:12}),n:c=>'Bí câu, cả hội cười ồ.'+fx(c,{tam:-5})},
    {l:'Chỉ nhìn rồi thôi',f:c=>'Đi được mấy bước mới ngoảnh lại. Giữa đám hội, bóng áo ấy đã lẫn mất.'+fx(c,{tam:-1})}]},
A({id:'tinh_hoi_xuan_b',t:'Tình trong như đã',c:single,
 x:c=>`Đã mấy lần hẹn hò bên bờ ao. Người ấy hỏi ${N(c)}: "Bao giờ thì nhà mình mang trầu cau sang?"`,
 o:[{l:'Về thưa gia đình, đi hỏi cưới',gia:4,c:()=>G.money()>=m(4),f:c=>marry(c,lover(c,G.tierIdx()*4+4),false)+'Đám cưới đơn sơ mà vui.'+fx(c,{money:-m(4),tam:10})},
    {l:'Hẹn đợi lập nghiệp đã',r:[{eq:1,mi:0.4},55],y:c=>{c.flags.hxW=(c.flags.hxW||0)+1;if(c.flags.hxW>2){delete c.flags.lvP;c.flags.hxW=0;return 'Chờ mãi chưa thấy tin, người ấy nhận lời mai mối của nhà khác.'+fx(c,{tam:-8})}return 'Người ấy gật đầu chờ.'+nx(c,'tinh_hoi_xuan_b',12,24)},n:c=>'Người ấy giận dỗi, đi lấy chồng khác.'+fx(c,{tam:-12})},
    {l:'Lảng tránh',f:c=>'Mối tình tan dần.'+fx(c,{tam:-6})}]}),
{id:'tinh_thu_tinh',t:'Lá thư không ký tên',k:'Tình duyên',age:[15,28],c:single,
 x:c=>`Mấy tháng nay, cứ rằm là trước cửa có một lá thư thơ tình viết chữ rất đẹp, kẹp một cánh hoa khô.`,
 o:[{l:'Rình xem ai đưa thư',r:[{tri:1,eq:0.4},50],y:c=>{const p=lover(c,G.tierIdx()*4+6);return `Hóa ra là ${esc(G.nameOf(p))}, người vẫn lặng lẽ chào mình ngoài chợ.`+fx(c,{tam:8})+nx(c,'tinh_hoi_xuan_b',2,5)},n:c=>'Rình mãi chẳng thấy, thư cũng thôi đến.'+fx(c,{tam:-3})},
    {l:'Viết thư hồi âm để ở chỗ cũ',r:[{tri:0.6,mi:0.6},45],y:c=>'Thư qua thư lại cả năm trời.'+fx(c,{tri:1,tam:8})+nx(c,'tinh_hoi_xuan_b',6,12),n:c=>'Thư hồi âm bị người khác nhặt được, cả xóm đem ra trêu.'+fx(c,{tam:-6,fame:-1})},
    {l:'Đốt thư cho khỏi phiền',f:c=>'Giấy cháy quăn lại, cánh hoa khô thành tro. Rằm sau trước cửa không còn gì.'}]},
{id:'tinh_dich',t:'Tình địch',k:'Tình duyên',age:[17,30],c:c=>single(c)&&!!c.flags.yeu,
 x:c=>`${c.g==='nam'?'Con trai':'Con gái'} nhà ${pick(['lý trưởng','phú hộ','quan huyện'])} cũng để ý người trong lòng ${N(c)}, ${c.g==='nam'?'ngang nhiên mang lễ đến dạm ngõ trước':'nhờ mối đến thăm hỏi trước'}.`,
 o:[{l:'Đến thẳng nhà người ấy tỏ bày',r:[{mi:1,eq:0.6},60],y:c=>'Người ấy chọn mình.'+marry(c,lover(c,G.tierIdx()*4+4),true)+fx(c,{tam:12}),n:c=>'Cha mẹ người ta chê nhà mình nghèo.'+fx(c,{tam:-12})},
    {l:'Thách đấu tình địch',r:[{vo:1},55],y:c=>'Đánh kẻ kia chạy dài, nhưng mang tiếng côn đồ.'+fx(c,{fame:-3,tam:5}),n:c=>'Bị gia đinh nhà kẻ kia đánh nhừ tử.'+fx(c,{suc:-15,tam:-10})},
    {l:'Lùi bước',f:c=>{c.flags.yeu=null;return 'Đêm ngồi uống rượu một mình.'+fx(c,{tam:-10})}}]},
{id:'tinh_thanh_mai',t:'Thanh mai trúc mã',k:'Tình duyên',age:[18,28],c:single,once:1,
 x:c=>`Người bạn chơi từ thuở nhỏ nay đã lớn, đến nhà ${N(c)} chơi. Hai bên cha mẹ nhìn nhau cười ý nhị.`,
 o:[{l:'Thuận theo ý hai nhà',f:c=>marry(c,lover(c,G.tierIdx()*3),true)+'Cưới nhau trong tiếng cười của cả xóm.'+fx(c,{tam:10,on:2})},
    {l:'Chỉ coi như bạn',f:c=>'Cùng ăn hết đĩa bánh, nhắc chuyện trèo cây ngày nhỏ. Người kia cười, rồi về sớm hơn mọi bận.'+fx(c,{eq:1})}]},
{id:'tinh_goa_bua',t:'Gá nghĩa lần hai',k:'Tình duyên',age:[24,55],c:c=>!married(c)&&!!c.spouse,
 x:c=>`Đã mấy năm góa bụa. Có người mai mối một người ${c.g==='nam'?'đàn bà':'đàn ông'} hiền lành cũng chịu cảnh lẻ bóng.`,
 o:[{l:'Gá nghĩa',f:c=>marry(c,lover(c,G.tierIdx()*3,{age:age(c)+R(-5,3)}),true)+'Nhà lại có tiếng cười.'+fx(c,{tam:10})},
    {l:'Ở vậy thờ người cũ',f:c=>'Người đời khen thủy chung.'+fx(c,{fame:4,tam:-3})}]},
{id:'tinh_tieu_thu',t:'Cành vàng lá ngọc',k:'Tình duyên',age:[17,30],c:c=>single(c)&&c.mi>=55&&G.tierIdx()<=3,w:0.8,
 x:c=>`${c.g==='nam'?'Tiểu thư':'Công tử'} nhà ${pick(['viên ngoại','tri phủ','đại phú hộ'])} để ý ${N(c)} từ lần gặp ở chùa, sai người hầu mang khăn tay thêu đến.`,
 o:[{l:'Nhận khăn, hẹn gặp',f:c=>{return 'Lòng rộn ràng.'+fx(c,{tam:8})+nx(c,'tinh_tieu_thu_b',3,8)}},
    {l:'Trả lại, biết thân biết phận',f:c=>'Gói khăn lại như cũ, nhờ người hầu mang về. Đường chỉ thêu thì nhớ mãi.'+fx(c,{eq:1,tam:-2})}]},
A({id:'tinh_tieu_thu_b',t:'Nhà bên kia biết chuyện',c:single,
 x:c=>`Gia đình ${ta(c)} biết chuyện, cho người đến nói thẳng: muốn cưới thì phải có gia thế, công danh xứng đáng. Không thì cấm cửa.`,
 o:[{l:'Đến cầu hôn đàng hoàng',c:c=>fit(c,{t:4,f:250,q:3,d:2}),r:[{mi:0.6,eq:0.6,fame:0.4},60],y:c=>{const p=lover(c,30);p.flags.quyen=1;return 'Nhà bên kia gật đầu, của hồi môn chất đầy sân.'+marry(c,p,false)+fx(c,{money:m(R(40,80)),fame:20,hung:5})},n:c=>'Bị thử thách đủ đường rồi vẫn bị từ chối.'+fx(c,{tam:-12})},
    {l:'Xin hẹn ba năm để lập công danh',f:c=>'Bên kia nhận lời, cười nhạt.'+nx(c,'tinh_tieu_thu_c',30,40)},
    {l:'Rủ nhau bỏ trốn',r:[{eq:0.6,vo:0.4,tri:0.4},55],y:c=>{const p=lover(c,30);p.flags.thu=1;return 'Hai người trốn về quê mình thành thân. Nhà kia tuyên bố từ con.'+marry(c,p,true)+fx(c,{cfame:-15,on:-6,tam:10})},n:c=>'Bị gia đinh bắt lại, đánh một trận.'+fx(c,{suc:-20,fame:-10,tam:-15})},
    {l:'Buông tay',f:c=>'Cửa bên ấy khép lại. Món quà chưa kịp trao cất xuống đáy rương.'+fx(c,{tam:-10})}]}),
A({id:'tinh_tieu_thu_c',t:'Hẹn ba năm',c:single,
 x:c=>`Ba năm đã hết. ${fit(c,{t:4,f:250,q:3,d:2})?'Giờ đây công danh đã khác xưa, bên kia không còn cớ chê.':'Công danh vẫn dang dở. Nghe nói bên kia đã nhận lễ dạm ngõ của nhà khác.'}`,
 o:c=>fit(c,{t:4,f:250,q:3,d:2})?[{l:'Mang sính lễ tới',f:c=>{const p=lover(c,30);p.flags.quyen=1;return 'Lời hẹn ba năm thành sự thật.'+marry(c,p,false)+fx(c,{money:m(R(30,60)),fame:25,hung:5,tam:15})}}]
   :[{l:'Cướp dâu ngày cưới',r:[{vo:1,eq:0.4},75],y:c=>{const p=lover(c,30);p.flags.thu=1;return 'Cướp được người về, thành thân trong tiếng chửi rủa.'+marry(c,p,true)+fx(c,{cfame:-20,on:-8})},n:c=>'Bị bắt giải lên quan.'+fx(c,{suc:-20,fame:-25,money:-m(20)})},{l:'Lặng lẽ chúc phúc',f:c=>'Người ấy khóc suốt đêm cưới.'+fx(c,{tam:-15,eq:2})}]}),

/* ================= CỐT TRUYỆN: THƯƠNG TÂM TỪ ================= */
ST({id:'tt_a',t:'Xe ngựa trên đèo',age:[17,32],c:c=>single(c)&&!c.away,w:0.5,
 x:c=>`Trên đèo vắng, một cỗ xe ngựa sơn son bị toán cướp chặn đường. Gia đinh ngã gục, trong xe vọng ra tiếng ${c.g==='nam'?'thiếu nữ':'thiếu niên'} kêu cứu.`,
 o:[{l:'Xông vào đánh cướp',r:[{vo:1,suc:0.4},55],y:c=>'Đánh tan bọn cướp.'+fx(c,{fame:5,suc:-5})+nx(c,'tt_b',3,6,{v:'vo'}),n:c=>'Bị thương nhưng cầm cự được đến khi quan quân tới.'+fx(c,{suc:-R(15,25)})+nx(c,'tt_b',3,6,{v:'thuong'})},
    {l:'Dùng mẹo hô quan quân đến',r:[{tri:1,eq:0.4},55],y:c=>'Bọn cướp hoảng sợ bỏ chạy.'+nx(c,'tt_b',3,6,{v:'tri'}),n:c=>'Mẹo bị lật tẩy, phải chạy thục mạng.'+fx(c,{suc:-8,tam:-5})},
    {l:'Bỏ đi, không dính vào',f:c=>'Quay ngựa xuống đèo. Tiếng kêu cứu nhỏ dần, mà trong đầu thì không dứt.'+fx(c,{tam:-4})}]}),
A({id:'tt_b',t:'Ân nhân',k:'Thương Tâm Từ',
 x:(c,d)=>{const nm=c.g==='nam'?'Thương Tâm Từ':'Thương Cảnh Hành';return `Người trong xe hôm ấy tìm đến tận nhà. ${c.g==='nam'?'Nàng':'Chàng'} là ${nm}, ${c.g==='nam'?'thiên kim':'thế tử'} của Thương gia, dòng Hầu tước danh giá nhất vùng. ${d.v==='thuong'?'Thấy vết thương của '+N(c)+', '+(c.g==='nam'?'nàng':'chàng')+' rơm rớm nước mắt.':'Ánh mắt nhìn '+N(c)+' có điều gì đó khác lạ.'}`},
 o:[{l:'Trò chuyện, tỏ lòng ngưỡng mộ',c:single,r:[{mi:1,eq:0.6,tri:0.3},55],y:c=>'Hai người hẹn gặp ở chùa Hương Tích.'+fx(c,{tam:10})+nx(c,'tt_c',4,9),n:c=>'Lời lẽ vụng về, người ta lịch sự từ biệt.'+fx(c,{tam:-4})},
    {l:'Nhận lễ tạ ơn rồi thôi',f:c=>'Thương gia gửi trăm lạng bạc tạ ơn.'+fx(c,{money:m(R(15,30)),fame:8})},
    {l:'Từ chối lễ, chỉ xin làm bạn',r:[{eq:1},45],y:c=>(single(c)?'Người ấy càng thêm cảm mến.':'Người ấy nể nhà mình ngay thẳng, giữ lời bạn bè.')+fx(c,{fame:4})+(single(c)?nx(c,'tt_c',6,12):''),n:c=>'Người ấy nhận lễ về, cảm ơn rất phải phép, rồi không tới nữa.'}]}),
A({id:'tt_c',t:'Thương gia nổi giận',k:'Thương Tâm Từ',c:single,
 x:c=>`Chuyện hẹn hò đến tai Thương hầu gia. Ông cho gọi ${N(c)} đến phủ, lạnh lùng nói: "Con ta chỉ gả cho người có công danh. Kẻ ${G.tierName().toLowerCase()} mà dám trèo cao?" Thương gia đòi: gia thế từ Hào phú, hoặc làm quan từ Lục phẩm, hoặc đỗ thi Hội, hoặc có tước vị.`,
 o:[{l:'Đường hoàng cầu hôn',c:c=>fit(c,{t:4,f:99999,q:3,d:2}),r:[{mi:0.6,eq:0.8,fame:0.3},62],y:c=>{const p=lover(c,35,THUONG(c));p.flags.quyen=2;return 'Hầu gia gật đầu. Đám cưới rình rang cả phủ thành!'+marry(c,p,false)+fx(c,{fame:R(40,60),hung:8,money:m(R(60,120))})},n:c=>'Hầu gia ra thêm ba thử thách, mình hỏng một.'+fx(c,{tam:-10})+nx(c,'tt_d',24,36)},
    {l:'Xin hầu gia cho ba năm',c:c=>!fit(c,{t:4,f:99999,q:3,d:2}),f:c=>'Hầu gia nhếch mép: "Được, ba năm."'+fx(c,{tam:-3})+nx(c,'tt_d',30,40)},
    {l:'Rủ người ấy bỏ trốn',r:[{eq:0.6,tri:0.6,vo:0.3},62],y:c=>{const p=lover(c,35,THUONG(c));p.flags.thu=2;return 'Hai người trốn về quê thành thân. Thương gia thề không đội trời chung.'+marry(c,p,true)+fx(c,{cfame:-25,on:-10,tam:12})},n:c=>'Bị gia binh Thương phủ chặn lại, đánh gãy chân.'+fx(c,{suc:-30,hpMax:-R(3,5),fame:-15,tam:-20})},
    {l:'Lui về, giữ phận mình',f:c=>'Vái một vái rồi lui ra. Cổng phủ sơn son khép lại sau lưng, không có ai đuổi theo.'+fx(c,{tam:-15,eq:2})}]}),
A({id:'tt_d',t:'Lời hẹn với Thương gia',k:'Thương Tâm Từ',c:single,
 x:c=>fit(c,{t:4,f:99999,q:3,d:2})?`Hạn đã đến. ${N(c)} giờ đã khác xưa, đủ tư cách bước vào cổng Thương phủ.`:`Hạn đã đến mà công danh chưa thành. Thương gia đã nhận lễ của một vị thế tử khác, định ngày cưới.`,
 o:c=>fit(c,{t:4,f:99999,q:3,d:2})?[{l:'Mang sính lễ vào Thương phủ',f:c=>{const p=lover(c,35,THUONG(c));p.flags.quyen=2;return 'Người ấy đã đợi đúng ba năm. Đám cưới làm nức lòng cả phủ thành.'+marry(c,p,false)+fx(c,{fame:R(50,80),hung:10,tam:20})}}]
  :[{l:'Đến tiễn người ấy lần cuối',f:c=>'Người ấy dúi vào tay một cây trâm ngọc rồi quay đi.'+fx(c,{tam:-20,eq:3})},
    {l:'Cướp người trong ngày cưới',r:[{vo:1,tri:0.5},80],y:c=>{const p=lover(c,35,THUONG(c));p.flags.thu=2;return 'Cướp được người, cao chạy xa bay về quê.'+marry(c,p,true)+fx(c,{cfame:-35,on:-12})},n:c=>'Bị bắt giải lên quan, đánh trượng, phạt nặng.'+fx(c,{suc:-30,money:-m(40),fame:-40})}]}),

/* ================= CỐT TRUYỆN: HOA KHÔI LẠC NHẠN ================= */
ST({id:'lnh_a',t:'Tiếng đàn trên lầu Vọng Nguyệt',age:[18,40],g:'nam',c:c=>G.tierIdx()>=2&&!c.away,w:0.4,
 x:c=>`Bạn bè kéo ${N(c)} lên lầu Vọng Nguyệt nghe hoa khôi Lạc Nhạn đánh đàn. Khúc nhạc buồn đến nao lòng. Cuối buổi, nàng sai thị nữ hỏi tên ${N(c)}.`,
 o:[{l:'Họa một bài thơ tặng nàng',r:[{tri:0.6,mi:0.6},55],y:c=>'Nàng mời lên lầu đàm đạo.'+fx(c,{tam:8})+nx(c,'lnh_b',3,8),n:c=>'Thơ dở, bạn bè cười.'+fx(c,{tam:-3})},
    {l:'Ra về, không dính vào chốn này',f:c=>'Xuống lầu khi đàn còn chưa dứt hẳn. Tiếng thị nữ gọi với theo, mình không ngoảnh lại.'+fx(c,{eq:1})}]}),
A({id:'lnh_b',t:'Thân phận hoa khôi',k:'Lạc Nhạn',
 x:c=>`Lạc Nhạn kể nàng vốn là con nhà quan bị tịch biên, bị bán vào lầu xanh. Tú bà đòi giá chuộc thân rất cao. Một vị công tử nhà quyền thế cũng đang nhắm nàng làm thiếp.`,
 o:[{l:'Chuộc thân cho nàng',gia:80,s:'Tốn rất nhiều',c:()=>G.money()>=m(80),f:c=>{const p=lover(c,20,LACNHAN);return married(c)?'Chuộc nàng ra, nàng xin ở lại làm người nhà, lo việc đàn hát cho cả họ.'+fx(c,{money:-m(80),fame:-5,tam:10}):'Chuộc nàng về làm vợ. Người đời dị nghị, nhưng hai người hạnh phúc.'+marry(c,p,true)+fx(c,{money:-m(80),cfame:-8,tam:15})}},
    {l:'Giúp nàng kêu oan cho cha',r:[{tri:1,eq:0.6,fame:0.3},75],y:c=>'Án cũ được xét lại, nàng được trả tự do và minh oan.'+fx(c,{fame:R(25,40)})+nx(c,'lnh_c',6,12),n:c=>'Đụng chạm quyền thế, bị dằn mặt.'+fx(c,{suc:-15,tam:-8})},
    {l:'Thôi, phận ai nấy chịu',f:c=>'Nàng cúi đầu, lên lại dây đàn. Khúc sau nghe còn buồn hơn khúc trước.'+fx(c,{tam:-6})}]}),
A({id:'lnh_c',t:'Lạc gia phục hồi',k:'Lạc Nhạn',
 x:'Cha Lạc Nhạn được minh oan, phục chức. Lạc gia đến tận nhà tạ ơn.',
 o:[{l:'Xin cưới Lạc Nhạn',c:c=>!married(c),f:c=>{const p=lover(c,30,LACNHAN);p.flags.quyen=1;return 'Lạc gia vui vẻ gả con.'+marry(c,p,false)+fx(c,{fame:20,hung:5})}},
    {l:'Nhận lễ tạ, kết làm thông gia sau này',f:c=>'Lạc gia nhận là ân nhân.'+fx(c,{money:m(40),fame:15,hung:3})}]}),

/* ================= THÔNG GIA ================= */
{id:'ns_xin_tien',t:'Nhà ngoại khó khăn',k:'Thông gia',age:[18,70],c:c=>c.inLaw&&married(c)&&!c.spouseQ,
 x:c=>`Nhà bố mẹ đẻ của ${N(c)} gặp năm mất mùa, nhắn sang xin giúp ít tiền gạo.`,
 o:[{l:'Giúp hết lòng',gia:8,c:()=>G.money()>=m(8),f:c=>'Nhà ngoại biết ơn, người đời khen.'+fx(c,{money:-m(8),tam:8,fame:3})},
    {l:'Giúp một ít',gia:2,f:c=>'Gói tiền gạo gửi về, kèm câu dặn cha mẹ giữ sức. Mấy hôm sau có buồng chuối mang sang.'+fx(c,{money:-m(2),tam:2})},
    {l:'Từ chối',f:c=>{const s=spouseOf(c);if(s)G.addStat(s,'tam',-3);return 'Vợ chồng lục đục.'+fx(c,{tam:-12,on:-2})}}]},
{id:'ns_quyen_the',t:'Nhà vợ quyền thế',k:'Thông gia',age:[18,70],c:c=>{const s=spouseOf(c);return married(c)&&!c.inLaw&&s&&s.flags&&s.flags.quyen},
 x:c=>`Nhạc phụ của ${N(c)} gọi đến, bảo có thể nói giúp vài lời ${c.job==='quan'?'với Lại bộ':'với các thương hội'}. Đổi lại, phải giúp em vợ một việc.`,
 o:[{l:'Nhận lời',f:c=>{if(c.job==='quan'){c.flags.noPromoUntil=0;G.enqueue('promo',c.id)}return 'Được nâng đỡ.'+fx(c,{fame:8,bonus:0.08,hung:2})+(chance(0.35)?' Em vợ gây chuyện, phải đứng ra gánh.'+fx(c,{money:-m(15),fame:-5}):'')}},
    {l:'Khéo léo từ chối',r:[{eq:1},50],y:c=>'Nhà vợ vẫn vui vẻ.'+fx(c,{eq:1}),n:c=>'Nhà vợ phật ý.'+fx(c,{tam:-5})}]},
{id:'ns_thu_han',t:'Thương gia báo thù',k:'Thông gia',age:[18,80],c:c=>{const s=spouseOf(c);return married(c)&&s&&s.flags&&s.flags.thu},pcd:48,
 x:c=>`Nhà ${esc(spouseOf(c).surname)} vẫn chưa nguôi chuyện năm xưa. Họ cho người ${pick(['phá việc làm ăn','tố cáo lên quan','đe dọa ngoài chợ'])} của nhà ${N(c)}.`,
 o:[{l:'Đến tạ tội, xin làm lành',r:[{eq:1,mi:0.4,fame:0.3},62],y:c=>{spouseOf(c).flags.thu=0;spouseOf(c).flags.quyen=1;return 'Thấy cháu ngoại, ông bà ngoại mủi lòng. Hai nhà hòa giải.'+fx(c,{fame:10,on:6,tam:10})},n:c=>'Bị đuổi ra cổng.'+fx(c,{tam:-8})},
    {l:'Cứng rắn chống lại',r:[{tri:0.6,eq:0.4,vo:0.4},60],y:c=>'Họ biết khó mà lui.'+fx(c,{on:2}),n:c=>'Thiệt hại không nhỏ.'+fx(c,{money:-m(R(15,40)),on:-4})},
    {l:'Chịu đựng',f:c=>'Đóng bớt cửa, đền chỗ hỏng, không đáp lời nào. Đòn của họ vẫn tới, chỉ thưa dần.'+fx(c,{money:-m(8),tam:-6})}]},
{id:'ns_me_chong',t:'Mẹ chồng nàng dâu',k:'Gia đình',age:[16,60],g:'nữ',pair:(o,c)=>c.inLaw&&o.g==='nữ'&&spouseOf(c)&&spouseOf(c).parents.includes(o.id)&&age(o)>=40,
 x:(c,d)=>`${esc(O(d).given)} chê ${N(c)} ${pick(['nấu ăn nhạt','dậy muộn','tiêu hoang','chưa sinh được cháu trai'])}. Bữa cơm nào cũng nặng nề.`,
 o:[{l:'Nhẫn nhịn, chiều lòng mẹ chồng',f:(c,d)=>{G.addStat(O(d),'tam',5);return 'Mẹ chồng dần nguôi.'+fx(c,{tam:-6,eq:1,on:2})}},
    {l:'Nhờ chồng nói đỡ',r:[{eq:1,mi:0.3},55],y:(c,d)=>'Mẹ chồng thôi soi mói.'+fx(c,{tam:4}),n:(c,d)=>'Mẹ chồng càng giận, bảo con dâu xúi con trai.'+fx(c,{tam:-8,on:-3})},
    {l:'Cãi lại cho ra lẽ',f:(c,d)=>{G.addStat(O(d),'tam',-10);return 'Cả nhà xôn xao.'+fx(c,{tam:3,on:-6,fame:-2})}}]},
{id:'ns_ve_ngoai',t:'Về thăm nhà ngoại',k:'Thông gia',sea:['xuan'],age:[18,60],c:c=>c.inLaw&&married(c),
 x:c=>`Tết đến, ${N(c)} xin về thăm nhà bố mẹ đẻ.`,
 o:[{l:'Sắm quà hậu cho về',gia:4,c:()=>G.money()>=m(4),f:c=>'Nở mày nở mặt với nhà ngoại.'+fx(c,{money:-m(4),tam:10})},
    {l:'Cho về tay không',f:c=>'Về được nhà, nhưng nhà ngoại xì xào nhà chồng keo.'+fx(c,{tam:2,fame:-1})},
    {l:'Không cho về, nhà đang bận',f:c=>'Ở lại lo việc Tết, nhà kịp hàng, nhưng lòng nặng trĩu.'+fx(c,{tam:-10,on:-2,money:m(1)})}]},

/* ================= XUẤT GIÁ, Ở RỂ VÀO NHÀ MẠNH HƠN ================= */
{id:'xg_cau_hon',t:'Nhà quyền quý cầu thân',k:'Hôn sự',age:[16,24],g:'nữ',c:c=>single(c)&&!G.isHead(c)&&!c.inLaw&&c.mi>=40,w:0.9,
 x:c=>{const t=G.tierIdx();return `Một nhà ${t>=4?'thế gia vọng tộc':t>=2?'hào phú trong phủ':'hương thân khá giả'} cho người mang lễ đến hỏi ${N(c)} về làm dâu cho con trai họ. Sính lễ rất hậu. Xuất giá thì ${N(c)} sẽ thành người nhà bên ấy.`},
 o:[{l:'Gả đi',s:'Nhận sính lễ, kết thông gia',f:c=>{G.goOut(c);G.log(`${G.nameOf(c)} xuất giá.`,'gd');return 'Kiệu hoa rước đi trong tiếng pháo.'+fx(c,{money:m(R(15,40)),cfame:R(8,15),hung:4})}},
    {l:'Hỏi ý con trước',r:[{eq:1},45],y:c=>{G.goOut(c);return 'Con gật đầu, xuất giá vui vẻ.'+fx(c,{money:m(R(15,40)),cfame:10,hung:4})},n:c=>'Con khóc lóc không chịu. Nhà kia phật ý bỏ về.'+fx(c,{tam:-5})},
    {l:'Từ chối, giữ con ở nhà',f:c=>'Sính lễ khiêng về nguyên vẹn. Tối ấy cả nhà ăn cơm, không ai nhắc mà ai cũng vui.'+fx(c,{tam:3})}]},
{id:'xg_o_re',t:'Kén rể',k:'Hôn sự',age:[17,28],g:'nam',c:c=>single(c)&&!G.isHead(c)&&!c.inLaw&&alive().filter(p=>p.g==='nam'&&!p.inLaw&&age(p)>=16).length>=2,w:0.6,
 x:c=>`Một nhà ${pick(['viên ngoại','phú thương','võ quan'])} chỉ có con gái, muốn kén ${N(c)} về ở rể nối dõi. Nhà họ giàu hơn nhà mình nhiều.`,
 o:[{l:'Cho đi ở rể',s:'Mất một người con trai, được nhà thông gia mạnh',f:c=>{G.goOut(c);G.log(`${G.nameOf(c)} đi ở rể.`,'gd');return 'Từ nay con thành người nhà bên ấy.'+fx(c,{money:m(R(20,50)),cfame:5,hung:3})}},
    {l:'Từ chối',f:c=>'Con trai nhà này không đi ở rể.'+fx(c,{fame:2})}]},

/* ================= CON NUÔI ================= */
{id:'nuoi_tre_bo_roi',t:'Đứa trẻ trước cổng',k:'Con nuôi',age:[20,65],w:0.7,cd:36,
 x:(c,d)=>{const n=G.tie.kidOffer(c,d,{age:0,why:'bị bỏ trước cổng nhà'});return `Sáng sớm, ${N(c)} mở cổng thấy ${esc(n.n)}, một ${d.kid.g==='nam'?'bé trai':'bé gái'} quấn tã đặt trong giỏ tre, khóc oe oe. Kèm theo là mảnh giấy: "Xin người nhân đức nuôi giùm". Tư chất của bé: ${d.pot}.`},
 o:(c,d)=>[{l:'Nhận làm con nuôi',f:c=>{const k=G.tie.kidTake(c,d);return `Đặt tên là ${esc(k.given)}.`+fx(c,{tam:8,fame:4})}},
    {l:'Đem gửi chùa',f:c=>{G.tie.kidAway(c,d,'các sư thầy trong chùa',R(30,60));return 'Sư thầy nhận bé, hứa nuôi nấng. Mình ghé thăm khi có dịp.'+fx(c,{fame:2})}},
    {l:'Báo lý trưởng',f:c=>{G.tie.kidAway(c,d,'một nhà trong làng do lý trưởng thu xếp',R(36,72));return 'Lý trưởng nhận lời tìm nhà nuôi bé.'}}]},
{id:'nuoi_hiem_muon',t:'Hiếm muộn',k:'Con nuôi',age:[30,55],c:c=>married(c)&&!kidsOf(c).some(k=>G.inClan(k)),
 x:(c,d)=>{const n=G.tie.kidOffer(c,d,{age:R(0,3),why:'cha mẹ mất sớm, họ hàng mách cho nhà'});return `Vợ chồng ${N(c)} lấy nhau đã lâu mà chưa có con. Họ hàng xì xào, rồi mách một ${d.kid.g==='nam'?'bé trai':'bé gái'} tên ${esc(n.n)}, ${d.kid.a<=1?'mới sinh':d.kid.a+' tuổi'}, cha mẹ mất sớm. Tư chất của bé: ${d.pot}.`},
 o:(c,d)=>[{l:'Đi chùa cầu tự',f:c=>{G.kidAdj(c,20,36);return 'Thành tâm khấn vái.'+fx(c,{money:-m(1),tam:3})}},
    {l:'Nhận con nuôi',f:c=>{const k=G.tie.kidTake(c,d);return `Nhận ${esc(k.given)} làm con.`+fx(c,{tam:8})}},
    {l:'Mời thầy thuốc giỏi',gia:10,c:()=>G.money()>=m(10),f:c=>{G.kidAdj(c,20,36);const s=spouseOf(c);if(s){c.fert=Math.min(1.1,(c.fert||1)+0.2);s.wantChild=true;G.addStat(s,'suc',5)}return 'Uống thuốc đều đặn.'+fx(c,{money:-m(10),suc:5})}}]},

/* ================= MANG THAI ================= */
{id:'thai_dong',t:'Động thai',fixed:1,k:'Mang thai',
 x:c=>`${N(c)} đang mang thai thì đau bụng dữ dội, ra huyết.${c.preg&&c.preg.twins?' Lại là song thai, càng nguy.':''}`,
 o:[{l:'Mời thầy thuốc giỏi về ngay',gia:6,c:()=>G.money()>=m(6),r:[{suc:1},35],y:c=>'Thai được giữ.'+fx(c,{money:-m(6),suc:-5}),n:c=>{c.preg=null;return 'Không giữ được thai.'+fx(c,{money:-m(6),suc:-15,hpMax:-2,tam:-20})}},
    {l:'Nằm yên, uống thuốc nam',r:[{suc:1},55],y:c=>'Qua cơn nguy.'+fx(c,{suc:-8}),n:c=>{c.preg=null;return 'Sảy thai.'+fx(c,{suc:-20,hpMax:-3,tam:-20})}},
    {l:'Gượng làm việc tiếp',r:[{suc:1},75],y:c=>'May mà qua khỏi.'+fx(c,{suc:-10}),n:c=>{c.preg=null;return 'Sảy thai, người mẹ suýt chết.'+fx(c,{suc:-30,hpMax:-5,tam:-25})}}]},

/* d.1.5.138 (Tin 82): sảy thai trước chỉ có một dòng nhật ký. Engine (pregnancy) đã trừ sức khỏe, tâm trạng rồi mới gọi; hộp chọn cách gượng dậy */
{id:'say_thai',t:'Không giữ được con',fixed:1,k:'Mang thai',tags:{},
 x:c=>{const s=spouseOf(c);const o=s&&s.dead==null&&(s.away?1:0)===(c.away?1:0);return `Nửa đêm ${N(c)} đau quặn, tới sáng thì bà đỡ lắc đầu. Cái thai không còn nữa.${o?` ${esc(s.given)} ngồi bên giường, không biết nói gì.`:''}`},
 o:c=>{const s=spouseOf(c);const o=s&&s.dead==null&&(s.away?1:0)===(c.away?1:0);return [
    {l:`Mời thầy thuốc về bồi bổ (${G.fmtMoney(m(4))})`,c:()=>G.money()>=m(4),f:c=>`Thầy thuốc bắt mạch, kê thang bổ huyết, dặn kiêng nước lạnh đủ trăm ngày. ${N(c)} da dẻ hồng lại dần, lòng thì lâu hơn.`+fx(c,{money:-m(4),suc:6,tam:2})},
    {l:`Để ${o?esc(s.given):'người nhà'} ở bên, việc gì cũng gác lại`,c:()=>!!o||alive().some(p=>p.id!==c.id&&G.inClan(p)&&!p.away&&age(p)>=14),f:c=>{if(o){G.addStat(s,'tam',4);if(c.love!=null)c.love=s.love=Math.min(100,c.love+4)}return (o?`${esc(s.given)} nấu cháo, ngồi quạt, đêm nào cũng thức cùng. Hai người nói với nhau những điều xưa nay chưa nói.`:`Người trong nhà thay nhau ngồi với ${N(c)}, không ai nhắc tới chuyện ấy. Khóc được rồi thì người cũng nhẹ đi.`)+fx(c,{suc:3,tam:6,money:-m(1)})}},
    {l:'Thắp một nén nhang cho đứa trẻ',f:c=>`${N(c)} chọn một góc sau nhà, thắp một nén nhang, gọi đứa trẻ bằng cái tên đã nghĩ sẵn. Từ đó mỗi lần đi qua lòng thấy yên.`+fx(c,{tam:8})},
    {l:'Gượng dậy làm việc để khỏi nghĩ',f:c=>`Mới mấy hôm ${N(c)} đã lại bếp núc, giặt giũ, sổ sách. Tay bận thì đầu khỏi nghĩ, tháng ấy nhà dư thêm được ít tiền, chỉ có người là gầy rộc đi.`+fx(c,{money:m(3),suc:-4,tam:3,cc:1})}]}},

/* ================= CHUYỆN TRONG NHÀ ================= */
{id:'gd_anh_em_cai',t:'Anh em xích mích',k:'Gia đình',age:[10,60],pair:(o,c)=>sib(o,c)&&age(o)>=10,pcd:36,
 x:(c,d)=>{ /* d.1.5.75: lý do cãi phải hợp cảnh nhà: có đất mới chia đất, có vợ con mới vì vợ con, cha mẹ còn mới tranh việc chăm */
  const b=O(d);const A=G.S().people;const co=p=>!!p.spouse||A.some(k=>(k.parents||[]).includes(p.id)&&k.dead==null);const cm=(c.parents||[]).some(i=>{const q=G.P(i);return q&&q.dead==null&&!q.left});
  const L=['chuyện ai làm nhiều ai làm ít trong nhà'];if((G.S().farm&&G.S().farm.own)>0)L.push('chuyện chia phần đất');if((c.parents||[]).length)L.push('một món đồ cha mẹ để lại');if(co(c)||co(b))L.push('lời qua tiếng lại của vợ con');if(cm)L.push('chuyện ai phải chăm cha mẹ');
  return `${N(c)} và ${esc(b.given)} cãi nhau to vì ${pick(L)}.`},
 o:[{l:'Nhường nhịn',f:(c,d)=>{G.addStat(O(d),'tam',5);return 'Anh em làm lành.'+fx(c,{eq:1,tam:-3,on:2})}},
    {l:'Nói phải trái cho ra lẽ',r:[{eq:1,tri:0.5},55],y:(c,d)=>'Người kia nhận sai.'+fx(c,{eq:1}),n:(c,d)=>{G.addStat(O(d),'tam',-8);return 'Càng nói càng to chuyện.'+fx(c,{tam:-6,on:-4})}},
    {l:'Không nhìn mặt nhau',f:(c,d)=>{G.addStat(O(d),'tam',-6);return 'Cả nhà khó xử.'+fx(c,{tam:-4,on:-6})}}]},
{id:'gd_cha_con_nghe',t:'Cha mẹ ép nghề',k:'Gia đình',age:[14,20],pair:(o,c)=>c.parents.includes(o.id)&&age(o)>=30,pcd:60,
 x:(c,d)=>`${esc(O(d).given)} muốn ${N(c)} ${pick(['theo nghiệp đèn sách','nối nghề nhà','đi học buôn'])}, nhưng ${N(c)} lại mê ${pick(['múa võ','đàn hát','đi đây đi đó','nghề thuốc'])}.`,
 o:[{l:'Vâng lời cha mẹ',f:(c,d)=>{G.addStat(O(d),'tam',6);return 'Cha mẹ vui, lòng mình nặng trĩu.'+fx(c,{tam:-8,eq:1})}},
    {l:'Thuyết phục cha mẹ',r:[{eq:1,tri:0.4},55],y:(c,d)=>'Cha mẹ cho theo ý mình.'+fx(c,{tam:10}),n:(c,d)=>'Bị mắng là bất hiếu.'+fx(c,{tam:-8})},
    {l:'Bỏ nhà đi một thời gian',f:(c,d)=>{G.addStat(O(d),'tam',-12);return 'Cả nhà nháo nhác đi tìm.'+fx(c,{tam:4,on:-5,fame:-2})}}]},
{id:'gd_vo_chong_cai',t:'Vợ chồng to tiếng',k:'Gia đình',age:[18,70],pair:(o,c)=>c.spouse===o.id,pcd:30,
 x:(c,d)=>`${N(c)} và ${esc(O(d).given)} to tiếng vì ${pick(['chuyện tiền nong','chuyện dạy con','chuyện bên nội bên ngoại','tính hay đi đêm'])}.`,
 o:[{l:'Xuống nước làm lành',f:(c,d)=>'Rót chén nước, gọi khẽ một tiếng. Người kia còn quay mặt đi mà tay đã cầm lấy chén.'+fx(c,{tam:2,eq:1})+fx(O(d),{tam:5})},
    {l:'Cãi cho bằng được',r:[{eq:0.6,tri:0.6},55],y:(c,d)=>'Người kia im lặng.'+fx(O(d),{tam:-5}),n:(c,d)=>'Ném vỡ cả bát đĩa.'+fx(c,{tam:-8,on:-4})+fx(O(d),{tam:-8})},
    {l:'Cùng ra đình ngồi nói chuyện',r:[{eq:1},45],y:(c,d)=>'Hiểu nhau hơn.'+fx(c,{tam:8})+fx(O(d),{tam:8}),n:(c,d)=>'Ra tới đình thì gặp người quen, mỗi người nói một nơi. Về nhà lại đóng cửa hai phía.'+fx(c,{tam:-2})}]},
{id:'gd_hieu_thao',t:'Cha mẹ ốm nặng',k:'Gia đình',age:[14,70],pair:(o,c)=>c.parents.includes(o.id)&&o.suc<40,pcd:24,
 x:(c,d)=>`${esc(O(d).given)} ốm liệt giường. ${N(c)} phải lựa chọn giữa việc làm ăn và hầu hạ cha mẹ.`,
 o:[{l:'Ngày đêm hầu hạ',f:(c,d)=>{G.addStat(O(d),'suc',R(5,10));return 'Làng xóm khen hiếu thảo.'+fx(c,{fame:R(4,8),tam:-4,suc:-3,bonus:-0.02})+fx(O(d),{tam:10})}},
    {l:'Thuê người chăm',gia:3,c:()=>G.money()>=m(3),f:(c,d)=>{G.addStat(O(d),'suc',3);return 'Người được thuê khéo tay, cháo thuốc đúng giờ. Người ốm vẫn hay hỏi con đâu.'+fx(c,{money:-m(3)})}},
    {l:'Lo việc làm ăn',f:(c,d)=>'Thuốc giao người khác sắc, mình ra khỏi nhà từ sớm. Người ốm nằm nghe tiếng bước chân xa dần.'+fx(O(d),{tam:-10})+fx(c,{fame:-3})}]},
{id:'gd_chi_dau',t:'Chị em dâu',k:'Gia đình',age:[16,60],g:'nữ',pcd:36,
 pair:(o,c)=>{if(!c.inLaw||!o.inLaw||o.g!=='nữ'||o.hh!==c.hh)return false;const a=spouseOf(c),b=spouseOf(o);return !!(a&&b&&a.id!==b.id&&a.parents.some(id=>b.parents.includes(id)))}, /* d.1.5.112 (save họ Quách năm 33): trước chỉ kiểm hai người nữ cưới vào cùng hộ nên mẹ chồng với con dâu cũng thành chị em dâu; nay chồng hai người phải là anh em */
 x:(c,d)=>{const a=spouseOf(c);const me=a&&alive().find(p=>p.g==='nữ'&&a.parents.includes(p.id));return `${N(c)} và ${esc(O(d).given)}, hai chị em dâu, ganh nhau chuyện ${me?'ai được mẹ chồng thương hơn':'ai làm nhiều, ai làm ít trong nhà'}.`},
 o:[{l:'Rủ nhau làm chung việc nhà',r:[{eq:1},50],y:(c,d)=>'Thành thân như chị em ruột.'+fx(c,{tam:5,on:3})+fx(O(d),{tam:5}),n:(c,d)=>'Người kia vẫn lạnh nhạt.'},
    {l:'Mách chồng',f:(c,d)=>'Anh em trai cũng sinh ra cãi nhau.'+fx(c,{on:-4})}]},
{id:'gd_con_tre_nghich',t:'Trẻ con nghịch dại',k:'Gia đình',age:[4,10],
 x:c=>`${N(c)} nghịch dại, ${pick(['trèo cây ổi nhà hàng xóm bị ngã','đốt rơm suýt cháy bếp','trốn ra bờ sông tắm','đánh nhau với con nhà lý trưởng'])}.`,
 o:[{l:'Phạt quỳ, dạy dỗ',f:c=>'Quỳ xong phải nói lại cho đúng mình sai ở đâu. Nước mắt nước mũi, nhưng nhớ.'+fx(c,{eq:1,tam:-4})},
    {l:'Bỏ qua, trẻ con mà',f:c=>'Nó cười hì hì, chạy ra sân, mũi còn nhọ.'+fx(c,{tam:3})+(chance(0.3)?' Lần sau còn nghịch hơn.'+fx(c,{suc:-5}):'')}]},

/* ================= GIA CHỦ PHÂN XỬ ================= */
{id:'gc_tranh_gia_tai',t:'Tranh gia tài',k:'Gia pháp',head:1,age:[45,90],c:c=>kidsOf(c).filter(k=>G.inClan(k)&&age(k)>=18&&!k.inLaw).length>=2,pcd:60,
 x:c=>`Các con của ${N(c)} bắt đầu tính chuyện chia gia tài, ngấm ngầm kéo bè. Không khéo thì nhà tan cửa nát.`,
 o:[{l:'Định rõ người kế tự, chia phần công bằng',r:[{eq:1,tri:0.5},55],y:c=>'Ai nấy đều phục.'+fx(c,{on:10,fame:4}),n:c=>'Có đứa vẫn ấm ức.'+fx(c,{on:-4})},
    {l:'Dồn hết cho con trưởng',f:c=>'Con trưởng mừng, các con khác oán.'+fx(c,{on:-8})},
    {l:'Lập gia quy: không chia, giữ chung',f:c=>'Gia sản được giữ nguyên.'+fx(c,{on:4,hung:2,tam:-3})}]},
{id:'gc_con_hu',t:'Con cháu hư hỏng',k:'Gia pháp',head:1,age:[30,90],c:()=>alive().some(p=>!G.isHead(p)&&age(p)>=14&&(p.fame<0||p.habits.some(h=>['bac','thanhlau','xahoa','ruou'].includes(h)))),pcd:36,
 x:c=>{const b=alive().find(p=>!G.isHead(p)&&age(p)>=14&&(p.fame<0||p.habits.some(h=>['bac','thanhlau','xahoa','ruou'].includes(h))));c.flags.hu=b.id;return `${NM(b)} ${b.habits.includes('bac')?'nợ bạc khắp nơi':b.habits.includes('thanhlau')?'đêm nào cũng ở chốn lầu xanh':b.fame<0?'gây tai tiếng khắp vùng':'say xỉn suốt ngày'}. Họ hàng đòi gia chủ phải xử.`},
 o:[{l:'Mở từ đường, đánh đòn trước tổ tiên',f:c=>{const b=G.P(c.flags.hu);if(!b)return '';const h=b.habits.find(h=>['bac','thanhlau','xahoa','ruou'].includes(h));if(h&&chance(0.5)){b.habits=b.habits.filter(x=>x!==h);return 'Kẻ hư hỏng sợ hãi, bỏ được thói xấu.'+fx(c,{on:6})}G.addStat(b,'tam',-15);return 'Đánh đòn nhưng chưa chừa.'+fx(c,{on:3})}},
    {l:'Khuyên nhủ nhẹ nhàng',r:[{eq:1},60],y:c=>{const b=G.P(c.flags.hu);if(b){b.habits=b.habits.filter(x=>!['bac','thanhlau','xahoa','ruou'].includes(x));b.fame=Math.max(b.fame,0)}return 'Lời gia chủ thấm vào lòng, kẻ kia hối cải.'+fx(c,{on:5})},n:c=>'Nói như nước đổ lá khoai.'+fx(c,{on:-3})},
    {l:'Trục xuất khỏi gia tộc',f:c=>{const b=G.P(c.flags.hu);if(!b)return '';b.left='expelled';b.leftT=S().t;G.log(`${G.nameOf(b)} bị trục xuất khỏi gia tộc.`,'hi');return 'Gia phong được giữ.'+fx(c,{on:4,cfame:4})}},
    {l:'Bao che',f:c=>'Trước họ thì nói đỡ, sau lưng thì trả nợ thay. Người trong nhà nhìn nhau.'+fx(c,{on:-6,cfame:-4})}]},
{id:'gc_tu_duong',t:'Xây từ đường',k:'Gia pháp',head:1,age:[35,90],c:()=>G.tierIdx()>=2&&!S().tuduong,once:1,
 x:c=>`Họ hàng bàn chuyện xây từ đường thờ tổ tiên, làm nơi họp họ.`,
 o:[{l:'Xây to đẹp',gia:60,c:()=>G.money()>=m(60),f:c=>{S().tuduong=2;return 'Từ đường uy nghi, con cháu tự hào.'+fx(c,{money:-m(60),cfame:R(25,40),on:10,hung:4})}},
    {l:'Xây vừa phải',gia:15,c:()=>G.money()>=m(15),f:c=>{S().tuduong=1;return 'Có nơi thờ phụng.'+fx(c,{money:-m(15),cfame:8,on:5})}},
    {l:'Chưa phải lúc',f:c=>'Việc gác lại. Bài vị tổ tiên vẫn ở gian giữa như xưa.'}]},
{id:'gc_phan_xu',t:'Phân xử chuyện nhà',k:'Gia pháp',head:1,age:[30,90],c:()=>alive().filter(p=>!p.away&&age(p)>=16).length>=4,pcd:36,
 x:c=>`Hai hộ trong nhà tranh nhau ${pick(window.BN_QUE(['gian nhà phía đông','con trâu cày','giếng nước','khoản tiền chung']))}. Ai cũng nhìn gia chủ.`,
 o:[{l:'Xử theo lý',r:[{tri:0.6,eq:0.8},55],y:c=>'Ai nấy tâm phục.'+fx(c,{on:8,fame:2}),n:c=>'Một bên cho là thiên vị.'+fx(c,{on:-5})},
    {l:'Xử theo tình, chia đôi',f:c=>'Mỗi bên một nửa, không bên nào thắng. Tối ấy hai nhà lại mượn nhau cái nồi.'+fx(c,{on:3})},
    {l:'Bỏ tiền nhà mua thêm cho đủ',gia:5,c:()=>G.money()>=m(5),f:c=>'Mua thêm một phần, ai cũng có. Quỹ chung vơi đi mà cửa hai nhà lại mở.'+fx(c,{money:-m(5),on:6})}]},

/* ================= HỘ Ở RIÊNG ================= */
{id:'hh_xay_them',t:'Hộ riêng muốn nới nhà',k:'Hộ ở riêng',hh:1,age:[25,70],c:c=>G.hhOf(c).home<4,pcd:60,
 x:c=>`Nhà riêng của ${N(c)} đã chật, con cái đông. ${N(c)} xin gia tộc bỏ tiền nới rộng.`,
 o:c=>[{l:'Bỏ tiền xây lại',giaD:G.HOMES[Math.min(G.HOMES.length-1,G.hhOf(c).home+1)].cost*0.8,c:c=>G.money()>=G.HOMES[G.hhOf(c).home+1].cost*0.8,f:c=>{const h=G.hhOf(c);const cost=Math.round(G.HOMES[h.home+1].cost*0.8);h.home++;return `Dựng xong ${G.HOMES[h.home].n.toLowerCase()}.`+fx(c,{money:-cost,tam:8})}},
    {l:'Bảo tự lo',f:c=>'Bên ấy dạ một tiếng rồi về. Gian nhà chật lại kê thêm một chiếc giường.'+fx(c,{tam:-5})}]},
{id:'hh_hoa_hoan',t:'Nhà riêng bị cháy',k:'Hộ ở riêng',hh:1,age:[16,90],w:0.4,cd:48,c:c=>G.hhOf(c).home>=2,
 x:c=>`Đêm hanh khô, nhà riêng của ${N(c)} bén lửa.`,
 o:[{l:'Cả nhà xông vào dập lửa',r:[{suc:0.6,tri:0.4},55],y:c=>'Cứu được phần lớn.'+fx(c,{suc:-5}),n:c=>{const h=G.hhOf(c);h.home=Math.max(1,h.home-1);return 'Nhà cháy rụi, phải dựng tạm.'+fx(c,{suc:-12,tam:-15})}},
    {l:'Chạy ra trước, của đi thay người',f:c=>{const h=G.hhOf(c);h.home=Math.max(1,h.home-1);return 'Người không sao, nhà mất.'+fx(c,{tam:-10})}}]},
{id:'hh_ve_chung',t:'Xin về ở chung',k:'Hộ ở riêng',hh:1,age:[25,90],c:c=>!G.isHead(c),pcd:120,
 x:c=>`Làm ăn riêng vất vả, vợ chồng ${N(c)} xin về ở chung nhà chính.`,
 o:[{l:'Cho về',f:c=>{const id=c.hh;const mh=G.mainHH();alive().filter(p=>p.hh===id).forEach(p=>p.hh=mh);return 'Cả nhà lại sum họp, nhà chính thêm mấy miệng ăn.'+fx(c,{tam:6,on:1,money:-m(4)})}},
    {l:'Khuyên cố gắng ở riêng',f:c=>'Hai vợ chồng cắn răng làm tiếp, tay nghề cứng thêm.'+fx(c,{tam:-3,m:1})}]},
{id:'hh_lam_an',t:'Hộ riêng làm ăn',k:'Hộ ở riêng',hh:1,age:[20,70],pcd:36,
 x:c=>`Hộ riêng của ${N(c)} ${chance(0.5)?'buôn bán phát đạt, gửi về biếu gia tộc':'gặp hạn, nợ nần, nhờ gia tộc cứu giúp'}.`,
 o:[{l:'Xem xét',f:c=>chance(0.55)?'Hộ riêng gửi biếu một khoản.'+fx(c,{money:m(R(5,20)),hung:2}):'Gia tộc phải bỏ tiền trả nợ giúp.'+fx(c,{money:-m(R(5,15)),tam:-4})}]},
];});
