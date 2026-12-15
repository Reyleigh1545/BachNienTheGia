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
const rel=(n,v,why)=>{if(!n)return {};try{if(Math.abs(v)>=10&&G.qtvNho)G.qtvNho(n,v)}catch(e){} /* d.1.5.118: ghi việc ghế vào NPC để hộp ơn oán nhắc đúng việc cũ */try{if(v>=10&&G.tie.on)G.tie.on(n,Math.round(v/4));if(v<=-10&&G.tie.oan)G.tie.oan(n,Math.round(-v/2))}catch(e){}return {qh:G.tie.rel(n,v,why)}}; /* d.1.5.115: ghi ơn oán như ev-d1596a */
const FM=v=>G.fmtMoney(v);const ng=d=>d.npc?G.tie.get(d.npc):null;const tui=(c,v)=>(c.purse||0)>=v;
/* d.1.5.115 (Tin 69): thủy lợi khu, trả tiền việc quan (túi riêng trước, thiếu thì công quỹ), cấp trên thật */
const thuy=(c,v)=>{const K=khu(c);if(!K||!v)return '';K.k.thuy=Math.max(0,Math.min(100,(K.k.thuy==null?50:K.k.thuy)+v));return tra('Thủy lợi trong vùng',v)};
const coChi=(c,v)=>(c.purse||0)>=v||G.money()>=v;
const chi=(c,v)=>(c.purse||0)>=v?{purse:-v}:{money:-v};
const cap=c=>c.flags&&c.flags.qtSup?G.tie.get(c.flags.qtSup):null;

const bong=c=>(Q()&&Q().bong(c))||300; /* d.1.5.113: người chưa có ghế thì bổng 0, giá thành "0 đồng" */
const QV=(tg,o,f)=>{f=f||{};return Object.assign({tags:{},k:'Quan trường',job:['quan'],fixed:1,c:c=>{if(tag(c)!==tg)return false;if(f.loc===1){const W=G.seatWh&&G.seatWh(c.seat);if(!(W&&W.local))return false}return true}},o)}; /* d.1.5.116: f.loc 1 chỉ ghế địa phương, như ev-d1596a.js */
const npc=(c,d,o)=>{if(d.npc){const n=G.tie.get(d.npc);if(n)return n}const n=G.tie.ensure(c,Object.assign({key:o.key+'_'+S().t,rel:R(-5,10)},o));d.npc=n.id;return n};
return [
QV('dan',{id:'qtv_dan',t:'Hai làng tranh nước',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan',vai:['huong_truong'],nghe:'lý trưởng làng trên',g:'nam',age:R(45,62),tier:1,why:'tranh nước'});
  return `Làng trên đắp đập giữ nước, làng dưới ruộng nứt nẻ kéo tới nha kêu oan. ${esc(n.n)}, lý trưởng làng trên, mang lễ tới xin "xét cho công bằng".`},
 o:(c,d)=>{const n=ng(d);const b=bong(c);return [
  {l:'Xuống tận nơi đo ruộng, cắm mốc, chia ngày tháo nước',r:[{tri:0.6,eq:0.4},55],y:cc=>'Mốc cắm xong, hai làng thay nhau tháo nước. Không ai được hết, không ai mất mùa.'+cong(cc,6)+vung(cc,4,2)+fx(cc,Object.assign({suc:-2,m:1},rel(n,-4,'bị chia bớt nước'))),
   n:cc=>'Đo mãi không xong, hai làng vẫn cãi nhau tới tháng sau.'+cong(cc,1)+vung(cc,-1,0)+fx(cc,{suc:-2,tam:-2})},
  {l:'Bắt hai làng góp phu đào thêm mương từ sông',f:cc=>'Mương mới dẫn nước về cả hai làng. Dân phải bỏ ba tuần đi phu.'+cong(cc,3)+vung(cc,-2,1)+thuy(cc,4)+fx(cc,rel(n,2,'có thêm mương'))},
  {l:'Mời hai lý trưởng ngồi lại, để hai làng tự giao kèo',r:[{eq:0.7,mi:0.3},50],y:cc=>'Hai làng ký giao kèo trước đình, tự giữ lấy. Cả huyện khen quan khéo.'+cong(cc,3)+vung(cc,2,3)+fx(cc,Object.assign({fame:2},rel(n,4,'được tự giao kèo'))),
   n:cc=>'Hai lý trưởng cãi to giữa sân nha. Giao kèo không thành.'+cong(cc,0)+vung(cc,-1,-1)+fx(cc,Object.assign({tam:-2},rel(n,-3,'cãi nhau ở nha')))},
  {l:'Nhận lễ, xử cho làng trên giữ đập',f:cc=>'Làng trên giữ nước. Làng dưới mất nửa vụ, tiếng oán truyền khắp huyện.'+cong(cc,-3)+vung(cc,-5,-2)+fx(cc,Object.assign({purse:b*2,liem:-5},rel(n,8,'được xử thắng')))}]}},{loc:1}),
QV('thue',{id:'qtv_thue',t:'Sổ thuế lệch',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue',vai:['huong_truong'],nghe:'hương lý giữ sổ đinh',g:'nam',age:R(38,58),tier:1,why:'khai thiếu sổ đinh'});const K=khu(c);const doi=K&&((K.k.doi||0)>0||(K.k.thinh||50)<35);d.doi=doi?1:0;
  return `Sổ đinh ${esc(n.n)} nộp lên hụt hơn trăm suất, dù số người không giảm. ${doi?'Vùng này lại đang đói.':'Hạn thuế sắp tới.'}`},
 o:(c,d)=>{const n=ng(d);const L=[
  {l:'Đích thân về làng soát lại từng hộ',r:[{tri:0.7,eq:0.3},58],y:cc=>'Soát ra đủ số đinh khai thiếu. Ngạch thuế thu đủ, hương lý bị phạt.'+cong(cc,6)+fx(cc,Object.assign({m:1,suc:-2},rel(n,-12,'bị soát sổ'))),
   n:cc=>'Soát được một nửa thì hết hạn. Thuế thu chưa đủ.'+cong(cc,1)+fx(cc,{tam:-2,suc:-2})},
  {l:'Bắt hương lý phải bù đủ ngạch',f:cc=>'Hương lý bù đủ, rồi quay ra thu thêm của dân cho đủ phần mình đã bù.'+cong(cc,3)+vung(cc,-3,0)+fx(cc,rel(n,-6,'bị bắt bù thuế'))},
  {l:'Dán bảng: nhà nào tự khai đủ đinh thì được bớt phu năm sau',r:[{eq:0.6,mi:0.4},52],y:cc=>'Nhiều nhà tự khai. Sổ đinh đủ dần, hương lý không giấu được nữa.'+cong(cc,4)+vung(cc,3,0)+fx(cc,rel(n,-4,'bị lộ sổ')),
   n:cc=>'Dân sợ khai ra thì bị thu thêm, chẳng ai tới.'+cong(cc,0)+vung(cc,1,0)+fx(cc,{tam:-1})}];
  if(d.doi)L.push({l:'Làm tờ xin giảm thuế cho dân đói',f:cc=>{const sp=cap(cc);return 'Tờ xin được chuẩn một phần. Dân biết ơn, cấp trên cho là không giữ được ngạch.'+cong(cc,-2)+vung(cc,6,1)+fx(cc,Object.assign({fame:4},sp?{qh:G.tie.rel(sp,-4,'ngạch bị hụt')}:{}))}});
  return L}},{loc:1}),
QV('an',{id:'qtv_an',t:'Án mạng chưa rõ',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an',vai:['lang_gieng'],nghe:'người làm thuê bị bắt vì nghi giết người',g:'nam',age:R(20,35),tier:0,why:'bị nghi án mạng'});
  return `Nhà buôn chết bên sông; nha lại bắt ${esc(n.n)}, người làm thuê, chỉ vì hôm trước hai bên cãi nhau. Nhà nạn nhân thúc xử nhanh, có người ngầm gửi bạc.`},
 o:(c,d)=>{const n=ng(d);const tien=bong(c);return [
  {l:'Khám lại hiện trường, hỏi từng người làm chứng',r:[{tri:0.6,eq:0.4},60],y:cc=>'Lần ra kẻ giết người là chủ nợ của nhà buôn. Người làm thuê được thả, quỳ lạy ở cổng nha.'+cong(cc,6)+vung(cc,2,3)+fx(cc,Object.assign({fame:4,m:1},rel(n,25,'được rửa oan'))),
   n:cc=>'Tra mãi không ra mối nào mới. Án treo, người làm thuê vẫn bị giam chờ.'+cong(cc,-2)+fx(cc,{tam:-3})},
  {l:`Cho người làm thuê tại ngoại, treo thưởng tìm hung thủ (${FM(tien)})`,c:()=>coChi(c,tien),f:cc=>'Hai tháng sau một người lái đò báo tin, bắt được chủ nợ của nhà buôn.'+cong(cc,4)+vung(cc,1,2)+fx(cc,Object.assign(chi(cc,tien),rel(n,15,'được tại ngoại')))},
  {l:'Giao nha lại dùng hình tra hỏi nghi phạm',f:cc=>{if(n){n.oan=(n.oan||0)+1}return 'Ba ngày sau người làm thuê nhận tội. Án khép nhanh, nhưng trong nha có kẻ thì thầm.'+cong(cc,3)+fx(cc,Object.assign({liem:-4},rel(n,-30,'bị ép nhận tội')))}}]}},{loc:1}),
QV('hoc',{id:'qtv_hoc',t:'Học trò nghèo',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc',vai:['hoc_tro'],nghe:'học trò nghèo sáng dạ',age:R(15,19),tier:0,main:'tri',why:'học trò của nha học'});
  return `${esc(n.n)}, học trò nghèo sáng dạ nhất lớp, phải bỏ buổi đi làm thuê. Cùng lúc một nhà giàu gửi lễ xin "kèm riêng" cho con.`},
 o:(c,d)=>{const n=ng(d);const tien=bong(c);return [
  {l:'Tối tối thắp đèn kèm riêng trò nghèo',f:cc=>{if(n)n.tri=Math.min(120,(n.tri||50)+6);return 'Học trò ấy tiến bộ rõ. Thầy thì gầy rộc.'+cong(cc,5)+fx(cc,Object.assign({tam:-2,suc:-2,m:1},rel(n,20,'được thầy kèm riêng')))}},
  {l:'Nhận dạy con nhà giàu, lấy tiền ấy cấp gạo cho trò nghèo',r:[{eq:0.5,mi:0.5},52],y:cc=>'Trò nghèo khỏi đi làm thuê. Nhà giàu biết chuyện còn khen thầy biết làm phúc.'+cong(cc,4)+fx(cc,Object.assign({fame:2},rel(n,12,'được cấp gạo'))),
   n:cc=>'Nhà giàu biết tiền mình nuôi trò khác, đòi lại lễ, nói xấu thầy khắp vùng.'+cong(cc,1)+fx(cc,Object.assign({fame:-3},rel(n,6,'được cấp ít gạo')))},
  {l:`Bỏ tiền túi nuôi trò nghèo ăn học (${FM(tien)})`,c:()=>tui(c,tien),f:cc=>{if(n)n.tri=Math.min(120,(n.tri||50)+3);return 'Trò nghèo đi học đều. Học trò truyền nhau chuyện thầy bỏ tiền nhà.'+cong(cc,3)+fx(cc,Object.assign({purse:-tien,fame:2},rel(n,25,'được thầy nuôi học')))}}]}}),
QV('giam',{id:'qtv_giam',t:'Dấu vết tham ô',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_giam',vai:['quan'],nghe:'quan coi kho có dấu tham ô',age:R(40,58),tier:3,why:'bị dò xét'});
  return `Sổ kho của ${esc(n.n)}, quan coi kho, lệch cả ngàn thạch thóc. Hắn sai người mang lễ tới xin "bỏ qua cho người cùng làm việc nước".`},
 o:(c,d)=>{const n=G.tie.get(d.npc);const b=bong(c);return [
  {l:'Dâng sớ hặc',r:[{tri:0.6,eq:0.4},62],y:cc=>{if(n)n.oan=(n.oan||0)+1;return 'Sớ dâng lên kèm sổ sách. Quan coi kho bị cách chức tra xét.'+cong(cc,7)+fx(cc,Object.assign({fame:6},n?rel(n,-35,'bị hặc'):{}))},
   n:cc=>{if(n)n.oan=(n.oan||0)+1;return 'Sổ sách bị cãi là ghi nhầm. Sớ bị bác, kẻ bị hặc thì nhớ mặt.'+cong(cc,-1)+fx(cc,Object.assign({fame:-4},n?rel(n,-25,'bị hặc'):{}))}},
  {l:'Gửi lời cảnh cáo riêng, cho bù lại kho',f:cc=>'Tháng sau kho được bù đủ. Việc không ra ngoài.'+cong(cc,2)+fx(cc,n?rel(n,6,'được tha'):{})},
  {l:'Nhận lễ, gấp sổ lại',f:cc=>'Sổ gấp lại. Lễ vào túi.'+cong(cc,-4)+fx(cc,Object.assign({purse:b*3,liem:-8},n?rel(n,10,'được bịt chuyện'):{}))}]}}),
QV('kinh',{id:'qtv_kinh',t:'Chiếu chỉ gấp',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_kinh',vai:['dong_lieu'],nghe:'đồng liêu hay đùn việc',age:R(30,55),tier:3,why:'đồng liêu cùng nha'});
  return `Nha phải xong một loạt văn thư trong ba ngày. ${esc(n.n)}, đồng liêu, cáo bận, đẩy hết phần mình sang bàn ${N(c)}.`},
 o:(c,d)=>{const n=G.tie.get(d.npc);return [
  {l:'Thức trắng làm cho xong',f:cc=>'Ba đêm không ngủ, văn thư nộp đúng hạn.'+cong(cc,6)+fx(cc,{suc:-4,tam:-3,m:1})},
  {l:'Chia lại việc, bắt đồng liêu làm phần mình',r:[{eq:0.7,mi:0.3},52],y:cc=>'Đồng liêu cằn nhằn nhưng phải làm. Văn thư xong đúng hạn.'+cong(cc,4)+fx(cc,n?rel(n,-5,'bị bắt làm việc'):{}),
   n:cc=>'Cãi nhau một trận, việc vẫn dồn lại. Nộp chậm một ngày.'+cong(cc,1)+fx(cc,Object.assign({tam:-3},n?rel(n,-10,'cãi nhau trong nha'):{}))},
  {l:`Thuê thầy viết ngoài chợ chép phần việc thường (${FM(bong(c))})`,c:()=>coChi(c,bong(c)),f:cc=>'Thầy viết chép, mình soát lại. Văn thư xong đúng hạn mà không phải thức.'+cong(cc,4)+fx(cc,chi(cc,bong(cc)))},
  {l:'Báo cấp trên chuyện đồng liêu đùn việc',f:cc=>'Cấp trên quở đồng liêu, bắt làm bù. Văn thư chậm một ngày, đồng liêu ghét ra mặt.'+cong(cc,2)+fx(cc,n?rel(n,-15,'bị báo lên'):{})}]}})
];
});
