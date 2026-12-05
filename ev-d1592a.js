/* Bách Niên Thế Gia · 7.0.0-d.1.5.92 · VIỆC RIÊNG CỦA TỪNG LOẠI GHẾ QUAN (mục 10 ý 17: "mỗi chức quan phải làm đúng việc của chức đó").
   Mỗi năm, quan văn người chơi điều khiển (ngồi ghế từ 10 tháng) có khoảng 70% gặp một việc đúng loại ghế mình (engine-qt.js hẹn qua G.later):
   qtv_dan (coi dân), qtv_thue (thuế), qtv_an (án), qtv_hoc (học), qtv_giam (giám sát), qtv_kinh (giấy tờ ở nha môn trên).
   Lựa chọn cộng trừ "Công khảo" (c.flags.qtB, cộng vào điểm kỳ khảo công kế tiếp rồi xóa) và đổi thật lòng dân, trật tự khu (S.kt), liêm, túi riêng,
   quan hệ với người trong chuyện (NPC thật). */
window.EVF.push(G=>{
const {R,fx,esc}=G;const S=()=>G.S();const N=c=>esc(c.given);const Q=()=>G.kc;
const tra=(ten,v)=>`<span class="fx"><span class="${v>=0?'up':'down'}">${ten} ${v>=0?'+':'−'}${Math.abs(v)}</span></span>`;
const ghe=c=>c.seat&&G.seatTm&&G.seatTm(c.seat);
const tag=c=>{const T=ghe(c);return T?T.tag:null};
const ten=c=>esc(G.seatName(c.seat));
const khu=c=>{const W=G.seatWh&&G.seatWh(c.seat);if(!W||!W.local)return null;const kt=G.kt&&G.kt.ensure?G.kt.ensure():S().kt;const k=kt&&kt.k&&kt.k[W.p];return k?{k,p:W.p}:null};
/* cộng công khảo cho kỳ xét tới */
const cong=(c,v)=>{c.flags.qtB=Math.max(-15,Math.min(15,(c.flags.qtB||0)+v));return tra('Công khảo năm nay',v)};
/* đổi lòng dân, trật tự thật của khu nơi ghế đóng */
const vung=(c,dl,dt)=>{const K=khu(c);if(!K)return '';let o='';if(dl){K.k.long=Math.max(0,Math.min(100,(K.k.long||50)+dl));o+=tra('Lòng dân trong vùng',dl)}if(dt){K.k.trat=Math.max(0,Math.min(100,(K.k.trat||50)+dt));o+=tra('Trật tự trong vùng',dt)}return o};
const rel=(n,v,why)=>({qh:G.tie.rel(n,v,why)});
const bong=c=>Q()?Q().bong(c):300;
const QV=(tg,o)=>Object.assign({tags:{},k:'Quan trường',job:['quan'],fixed:1,c:c=>tag(c)===tg},o);
const npc=(c,d,o)=>{if(d.npc){const n=G.tie.get(d.npc);if(n)return n}const n=G.tie.ensure(c,Object.assign({key:o.key+'_'+S().t,rel:R(-5,10)},o));d.npc=n.id;return n};
return [
QV('dan',{id:'qtv_dan',t:'Hai làng tranh nước',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan',vai:['huong_truong'],nghe:'lý trưởng làng trên',g:'nam',age:R(45,62),tier:1,why:'tranh nước'});
  return `Mùa cấy, làng trên đắp đập giữ nước, làng dưới ruộng nứt nẻ. ${esc(n.n)}, lý trưởng làng trên, mang lễ tới nha ${ten(c)} xin "xét cho công bằng". Người làng dưới thì kéo nhau tới cổng nha kêu oan.`},
 o:(c,d)=>{const n=G.tie.get(d.npc);const b=bong(c);return [
  {l:'Đích thân xuống đo ruộng, chia nước theo lệ',r:[{tri:0.6,eq:0.4},55],y:cc=>'Đo xong, cắm mốc, chia ngày tháo nước cho hai làng. Không ai được hết, nhưng không ai mất mùa.'+cong(cc,6)+vung(cc,4,2)+fx(cc,Object.assign({suc:-2,m:1},n?rel(n,-4,'bị chia bớt nước'):{})),
   n:cc=>'Đo mãi không xong, hai làng vẫn cãi nhau. Việc kéo dài sang tháng sau mới tạm yên.'+cong(cc,1)+vung(cc,-1,0)+fx(cc,{suc:-2,tam:-2})},
  {l:'Nhận lễ, xử cho làng trên giữ đập',f:cc=>'Làng trên giữ nước. Làng dưới mất nửa vụ, tiếng oán truyền khắp huyện.'+cong(cc,-3)+vung(cc,-5,-2)+fx(cc,Object.assign({purse:b*2,liem:-5},n?rel(n,8,'được xử thắng'):{}))},
  {l:'Giao cho nha lại xử theo sổ cũ',f:cc=>'Nha lại xử theo sổ cũ, làng nào đóng lệ nhiều thì được việc. Chuyện tạm êm.'+cong(cc,0)+vung(cc,-1,0)+fx(cc,{tam:1})}]}}),
QV('thue',{id:'qtv_thue',t:'Sổ thuế lệch',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue',vai:['huong_truong'],nghe:'hương lý giữ sổ đinh',g:'nam',age:R(38,58),tier:1,why:'khai thiếu sổ đinh'});const K=khu(c);const doi=K&&((K.k.doi||0)>0||(K.k.thinh||50)<35);d.doi=doi?1:0;
  return `Sổ đinh ${esc(n.n)} nộp lên ít hơn năm ngoái hơn trăm suất. Ai cũng biết số người không giảm. ${doi?'Năm nay vùng này lại đang đói kém, dân nộp đủ thuế đã khó.':'Hạn nộp thuế sắp tới.'}`},
 o:(c,d)=>{const n=G.tie.get(d.npc);const b=bong(c);const L=[
  {l:'Đích thân soát lại từng hộ',r:[{tri:0.7,eq:0.3},58],y:cc=>'Soát ra đủ số đinh khai thiếu. Ngạch thuế thu đủ, hương lý bị phạt.'+cong(cc,6)+fx(cc,Object.assign({m:1,liem:1},n?rel(n,-12,'bị soát sổ'):{})),
   n:cc=>'Soát được một nửa thì hết hạn. Thuế thu chưa đủ.'+cong(cc,1)+fx(cc,{tam:-2})},
  {l:'Bắt hương lý phải bù đủ ngạch',f:cc=>'Hương lý bù đủ, rồi quay ra thu thêm của dân cho đủ phần mình đã bù.'+cong(cc,3)+vung(cc,-3,0)+fx(cc,n?rel(n,-6,'bị bắt bù thuế'):{})},
  {l:'Lờ đi, nhận phần chia của hương lý',f:cc=>'Phần khai thiếu chia đôi. Thuế nộp lên hụt, cấp trên có hỏi.'+cong(cc,-3)+fx(cc,Object.assign({purse:b*2,liem:-6},n?rel(n,8,'được che sổ'):{}))}];
  if(d.doi)L.push({l:'Làm tờ xin giảm thuế cho dân đói',f:cc=>'Tờ xin giảm được chuẩn một phần. Dân trong vùng biết ơn, cấp trên thì cho là không giữ được ngạch.'+cong(cc,-2)+vung(cc,6,1)+fx(cc,{fame:4})});
  return L}}),
QV('an',{id:'qtv_an',t:'Án mạng chưa rõ',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an',vai:['lang_gieng'],nghe:'người làm thuê bị bắt vì nghi giết người',g:'nam',age:R(20,35),tier:0,why:'bị nghi án mạng'});
  return `Một nhà buôn chết bên bờ sông. Nha lại bắt ${esc(n.n)}, người làm thuê cho nhà ấy, vì có người thấy hai bên cãi nhau hôm trước. ${esc(n.n)} kêu oan. Nhà nạn nhân thúc ${ten(c)} xử cho nhanh, lại có người ngầm gửi bạc xin xử gọn.`},
 o:(c,d)=>{const n=G.tie.get(d.npc);const b=bong(c);return [
  {l:'Tra xét lại hiện trường và người làm chứng',r:[{tri:0.6,eq:0.4},60],y:cc=>'Lần ra kẻ giết người là người chủ nợ của nhà buôn. Người làm thuê được thả, quỳ lạy ở cổng nha.'+cong(cc,6)+vung(cc,2,3)+fx(cc,Object.assign({fame:4,m:1},n?rel(n,25,'được rửa oan'):{})),
   n:cc=>'Tra mãi không ra mối nào mới. Án treo, người làm thuê vẫn bị giam chờ.'+cong(cc,-2)+fx(cc,{tam:-3})},
  {l:'Dùng hình cho nghi phạm nhận tội',f:cc=>{if(n){n.oan=(n.oan||0)+1}return 'Ba ngày sau người làm thuê nhận tội. Án khép nhanh, nhưng trong nha có kẻ thì thầm.'+cong(cc,3)+fx(cc,Object.assign({liem:-4},n?rel(n,-30,'bị ép nhận tội'):{}))}},
  {l:'Nhận bạc, xử gọn cho xong',f:cc=>{if(n){n.oan=(n.oan||0)+1}return 'Án khép. Kẻ gửi bạc được yên, người làm thuê đi đày.'+cong(cc,-3)+vung(cc,0,-3)+fx(cc,Object.assign({purse:b*3,liem:-8},n?rel(n,-30,'bị xử oan'):{}))}}]}}),
QV('hoc',{id:'qtv_hoc',t:'Học trò nghèo',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc',vai:['hoc_tro'],nghe:'học trò nghèo sáng dạ',age:R(15,19),tier:0,main:'tri',why:'học trò của nha học'});
  return `Trong số học trò của ${ten(c)} có ${esc(n.n)}, nhà nghèo, sáng dạ hơn cả lớp nhưng phải bỏ buổi đi làm thuê. Kỳ thi tới gần. Cùng lúc một nhà giàu gửi lễ xin cho con được "kèm riêng".`},
 o:(c,d)=>{const n=G.tie.get(d.npc);const b=bong(c);return [
  {l:'Kèm riêng cho học trò nghèo, không lấy tiền',f:cc=>{if(n)n.tri=Math.min(120,(n.tri||50)+6);return 'Tối nào cũng thắp đèn giảng thêm. Học trò ấy tiến bộ rõ.'+cong(cc,6)+fx(cc,Object.assign({tam:-2,suc:-1,m:1},n?rel(n,20,'được thầy kèm riêng'):{}))}},
  {l:'Giảng đều cho cả lớp như thường lệ',f:cc=>'Cả lớp học đều tay. Không ai nổi bật, không ai bị bỏ lại.'+cong(cc,3)+fx(cc,{tam:1})},
  {l:'Nhận lễ, kèm riêng con nhà giàu',f:cc=>'Con nhà giàu học thêm buổi tối. Học trò nghèo thôi không tới lớp.'+cong(cc,0)+fx(cc,Object.assign({purse:b*2,liem:-2},n?rel(n,-8,'bị thầy bỏ quên'):{}))}]}}),
QV('giam',{id:'qtv_giam',t:'Dấu vết tham ô',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_giam',vai:['quan'],nghe:'quan coi kho có dấu tham ô',age:R(40,58),tier:3,why:'bị dò xét'});
  return `Dò sổ kho, ${N(c)} thấy số thóc nhập và xuất của ${esc(n.n)}, quan coi kho, lệch nhau cả ngàn thạch. ${esc(n.n)} nghe hơi, sai người mang lễ tới nhà xin "bỏ qua cho người cùng làm việc nước".`},
 o:(c,d)=>{const n=G.tie.get(d.npc);const b=bong(c);return [
  {l:'Dâng sớ hặc',r:[{tri:0.6,eq:0.4},62],y:cc=>{if(n)n.oan=(n.oan||0)+1;return 'Sớ dâng lên kèm sổ sách. Quan coi kho bị cách chức tra xét.'+cong(cc,7)+fx(cc,Object.assign({fame:6},n?rel(n,-35,'bị hặc'):{}))},
   n:cc=>{if(n)n.oan=(n.oan||0)+1;return 'Sổ sách bị cãi là ghi nhầm. Sớ bị bác, kẻ bị hặc thì nhớ mặt.'+cong(cc,-1)+fx(cc,Object.assign({fame:-4},n?rel(n,-25,'bị hặc'):{}))}},
  {l:'Gửi lời cảnh cáo riêng, cho bù lại kho',f:cc=>'Tháng sau kho được bù đủ. Việc không ra ngoài.'+cong(cc,2)+fx(cc,n?rel(n,6,'được tha'):{})},
  {l:'Nhận lễ, gấp sổ lại',f:cc=>'Sổ gấp lại. Lễ vào túi.'+cong(cc,-4)+fx(cc,Object.assign({purse:b*3,liem:-8},n?rel(n,10,'được bịt chuyện'):{}))}]}}),
QV('kinh',{id:'qtv_kinh',t:'Chiếu chỉ gấp',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_kinh',vai:['dong_lieu'],nghe:'đồng liêu hay đùn việc',age:R(30,55),tier:3,why:'đồng liêu cùng nha'});
  return `Nha môn nhận lệnh soạn xong một loạt văn thư trong ba ngày. ${esc(n.n)}, đồng liêu cùng nha, cáo bận, đẩy hết phần của mình sang bàn ${N(c)}.`},
 o:(c,d)=>{const n=G.tie.get(d.npc);return [
  {l:'Thức trắng làm cho xong',f:cc=>'Ba đêm không ngủ, văn thư nộp đúng hạn.'+cong(cc,6)+fx(cc,{suc:-4,tam:-3,m:1})},
  {l:'Chia lại việc, bắt đồng liêu làm phần mình',r:[{eq:0.7,mi:0.3},52],y:cc=>'Đồng liêu cằn nhằn nhưng phải làm. Văn thư xong đúng hạn.'+cong(cc,4)+fx(cc,n?rel(n,-5,'bị bắt làm việc'):{}),
   n:cc=>'Cãi nhau một trận, việc vẫn dồn lại. Nộp chậm một ngày.'+cong(cc,1)+fx(cc,Object.assign({tam:-3},n?rel(n,-10,'cãi nhau trong nha'):{}))},
  {l:'Làm phần mình, để chậm phần kia',f:cc=>'Văn thư nộp chậm. Cấp trên hỏi tới, cả hai cùng bị quở.'+cong(cc,-4)+fx(cc,{tam:-1})}]}})
];
});
