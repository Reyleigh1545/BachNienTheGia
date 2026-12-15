/* Bách Niên Thế Gia · 7.0.0-d.1.5.96 · THÊM VIỆC RIÊNG CHO TỪNG LOẠI GHẾ QUAN (chủ dự án 6/12, Tin 33: "việc thì ít mà lặp lại thì nhiều, giá trị không có,
   việc các ghế quan thực tế chẳng khác gì nhau").
   Mỗi loại ghế (coi dân, thuế, án, học, giám sát, giấy tờ) thêm hai việc; engine-qt.js bốc một trong ba việc của loại ghế, không lặp việc vừa gặp.
   Cùng khuôn ev-d1592a.js: người trong chuyện là NPC thật, lựa chọn cộng trừ "Công khảo năm nay" (c.flags.qtB) và đổi thật lòng dân, trật tự khu,
   liêm, túi riêng, quan hệ. Việc giấy tờ gồm cả trạm dịch, đón sứ, thông sự, sổ sách (nhãn ghế sửa ở data-v64.js cùng bản). */
window.EVF.push(G=>{
const {R,fx,esc}=G;const S=()=>G.S();const N=c=>esc(c.given);const Q=()=>G.kc;const FM=v=>G.fmtMoney(v);
const tra=(ten,v)=>`<span class="fx"><span class="${v>=0?'up':'down'}">${ten} ${v>=0?'+':'−'}${Math.abs(v)}</span></span>`;
const ghe=c=>c.seat&&G.seatTm&&G.seatTm(c.seat);
const tag=c=>{const T=ghe(c);return T?T.tag:null};
const ten=c=>esc(G.seatName(c.seat));
const khu=c=>{const W=G.seatWh&&G.seatWh(c.seat);if(!W||!W.local)return null;const kt=G.kt&&G.kt.ensure?G.kt.ensure():S().kt;const k=kt&&kt.k&&kt.k[W.p];return k?{k,p:W.p}:null};
const cong=(c,v)=>{c.flags.qtB=Math.max(-15,Math.min(15,(c.flags.qtB||0)+v));return tra('Công khảo năm nay',v)};
const vung=(c,dl,dt)=>{const K=khu(c);if(!K)return '';let o='';if(dl){K.k.long=Math.max(0,Math.min(100,(K.k.long||50)+dl));o+=tra('Lòng dân trong vùng',dl)}if(dt){K.k.trat=Math.max(0,Math.min(100,(K.k.trat||50)+dt));o+=tra('Trật tự trong vùng',dt)}return o};
const rel=(n,v,why)=>{if(!n)return {};try{if(Math.abs(v)>=10&&G.qtvNho)G.qtvNho(n,v)}catch(e){} /* d.1.5.118: ghi việc ghế vào NPC để hộp ơn oán nhắc đúng việc cũ *//* d.1.5.97 (Tin 39, Tin 33 còn thiếu: việc ghế có hậu sự nhiều năm sau): người được giúp nhiều ghi ơn, người bị đè nặng ghi oán; sổ ơn oán của NPC (engine-npc.js) sẽ đưa họ quay lại báo ơn (np_bao_an) hay trả thù (np_bao_thu) */try{if(v>=10&&G.tie.on)G.tie.on(n,Math.round(v/4));if(v<=-10&&G.tie.oan)G.tie.oan(n,Math.round(-v/2))}catch(e){}return {qh:G.tie.rel(n,v,why)}};
const bong=c=>(Q()&&Q().bong(c))||300; /* d.1.5.113: người chưa có ghế thì bổng 0, giá thành "0 đồng" */
/* f: loc 1 chỉ ghế địa phương, 0 chỉ ghế trung ương; rmin, rmax theo phẩm bậc ghế (0 Cửu phẩm … 8 Nhất phẩm) */
const QV=(tg,o,f)=>{f=f||{};const ok=c=>{if(tag(c)!==tg)return false;const T=ghe(c);const W=G.seatWh&&G.seatWh(c.seat);if(f.loc===1&&!(W&&W.local))return false;if(f.loc===0&&W&&W.local)return false;if(f.rmin!=null&&(T.r||0)<f.rmin)return false;if(f.rmax!=null&&(T.r||0)>f.rmax)return false;return true};return Object.assign({tags:{},k:'Quan trường',job:['quan'],fixed:1,c:ok},o)};
const QH=(...a)=>({qh:a.filter(Boolean)});
window.BN_QVH=G0=>({tra,ghe,tag,ten,khu,cong,vung,rel,bong,QV,QH,npc,ng,tui,thuy,coChi,chi,cap});
const npc=(c,d,o)=>{if(d.npc){const n=G.tie.get(d.npc);if(n)return n}const n=G.tie.ensure(c,Object.assign({key:o.key+'_'+S().t,rel:R(-5,10)},o));d.npc=n.id;return n};
const ng=d=>d.npc?G.tie.get(d.npc):null;
const tui=(c,v)=>(c.purse||0)>=v;
/* d.1.5.115 (Tin 69): thủy lợi khu, trả tiền việc quan (túi riêng trước, thiếu thì công quỹ), cấp trên thật */
const thuy=(c,v)=>{const K=khu(c);if(!K||!v)return '';K.k.thuy=Math.max(0,Math.min(100,(K.k.thuy==null?50:K.k.thuy)+v));return tra('Thủy lợi trong vùng',v)};
const coChi=(c,v)=>(c.purse||0)>=v||G.money()>=v;
const chi=(c,v)=>(c.purse||0)>=v?{purse:-v}:{money:-v};
const cap=c=>c.flags&&c.flags.qtSup?G.tie.get(c.flags.qtSup):null;
return [
/* ---------- coi dân ---------- */
QV('dan',{id:'qtv_dan2',t:'Đê vỡ sau mưa',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan2',vai:['huong_truong'],nghe:'lý trưởng làng ven sông',g:'nam',age:R(45,64),tier:1,why:'đê làng vỡ'});
  return `Mưa mười ngày, đê làng ven sông vỡ một quãng. ${esc(n.n)}, lý trưởng, chạy lên nha báo nước đã tràn ruộng mạ.`},
 o:(c,d)=>{const n=ng(d);const tien=bong(c)*3;return [
  {l:'Ra đê cùng dân phu đắp lại ngay',r:[{eq:0.6,tri:0.4},55],y:cc=>'Ba ngày ba đêm đội mưa đắp đê. Quãng vỡ được hàn lại, ruộng mạ cứu được quá nửa.'+cong(cc,7)+vung(cc,5,2)+fx(cc,Object.assign({suc:-4,tam:-2,fame:3},rel(n,10,'quan ra đê cùng dân'))),
   n:cc=>'Dân phu tới muộn, nước lên nhanh hơn sức đắp. Đê hàn được thì mạ đã ngập hết.'+cong(cc,2)+vung(cc,1,0)+fx(cc,{suc:-4,tam:-4})},
  {l:'Khơi bờ cho nước tràn sang bãi hoang, cứu ruộng mạ',r:[{tri:0.7,eq:0.3},55],y:cc=>'Nước rẽ sang bãi hoang, ruộng mạ thoát. Bãi hoang được phù sa, mùa sau trồng được màu.'+cong(cc,5)+vung(cc,3,1)+fx(cc,rel(n,6,'ruộng mạ thoát')),
   n:cc=>'Nước tràn cả xóm bãi, mấy nhà trôi mất bếp. Xóm ấy kéo lên nha kêu.'+cong(cc,0)+vung(cc,-3,-1)+fx(cc,Object.assign({tam:-3},rel(n,-4,'xóm bãi bị ngập')))},
  {l:'Xin kho trên xuất thóc cứu dân bị lụt',f:cc=>'Tờ xin được duyệt sau nửa tháng. Dân có gạo ăn, nhưng đê vẫn chờ mùa khô mới đắp.'+cong(cc,3)+vung(cc,3,0)+fx(cc,Object.assign({tam:-1},rel(n,4,'được cứu đói')))},
  {l:`Thuê thợ kè đá quãng đê yếu (${FM(tien)})`,c:()=>coChi(c,tien),f:cc=>'Thợ kè đá xong trước mùa nước sau. Quãng đê ấy từ nay vững.'+cong(cc,4)+vung(cc,2,0)+thuy(cc,5)+fx(cc,Object.assign(chi(cc,tien),rel(n,8,'đê được kè')))}]}},{loc:1}),
QV('dan',{id:'qtv_dan3',t:'Cường hào lấn ruộng',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_dan3',vai:['quyen_the'],nghe:'cường hào nhiều ruộng trong vùng',g:'nam',age:R(40,60),tier:3,why:'lấn ruộng dân'});
  return `Dân dâng đơn tố ${esc(n.n)}, nhà giàu nhất vùng, dời mốc lấn ruộng, ai cãi thì bị đánh. Hôm sau hắn mang lễ tới, nói "toàn là hiểu lầm".`},
 o:(c,d)=>{const n=ng(d);const b=bong(c);return [
  {l:'Lục sổ địa bạ ở phủ, đối chiếu từng thửa',r:[{tri:0.8,eq:0.2},60],y:cc=>'Sổ phủ ghi rõ mốc cũ. Nhà giàu phải trả ruộng và nộp phạt.'+cong(cc,6)+vung(cc,6,1)+fx(cc,Object.assign({m:1,suc:-2},rel(n,-25,'bị bắt trả ruộng'))),
   n:cc=>'Sổ phủ cũng bị sửa mấy chỗ. Không đủ chứng, việc kéo dài.'+cong(cc,0)+vung(cc,-1,0)+fx(cc,Object.assign({tam:-3,suc:-2},rel(n,-10,'bị đem sổ ra soát')))},
  {l:'Sai lính nhổ mốc giả, giữ ruộng cho dân rồi mới xử',r:[{eq:0.4,vo:0.3,mi:0.3},58],y:cc=>'Mốc giả bị nhổ ngay trong ngày. Tay chân nhà giàu không dám ra mặt.'+cong(cc,5)+vung(cc,4,3)+fx(cc,Object.assign({fame:4},rel(n,-30,'bị nhổ mốc'))),
   n:cc=>'Tay chân nhà giàu ra cản, đánh nhau với lính ngoài đồng.'+cong(cc,-1)+vung(cc,0,-3)+fx(cc,Object.assign({tam:-3},rel(n,-20,'bị nhổ mốc')))},
  {l:'Hòa giải, cho hai bên chia đôi phần lấn',f:cc=>'Nhà nông lấy lại được một nửa. Không ai vừa lòng, nhưng không ai kêu nữa.'+cong(cc,2)+vung(cc,1,1)+fx(cc,rel(n,-3,'phải trả nửa phần'))},
  {l:'Nhận lễ, bác đơn',f:cc=>'Đơn bị bác vì "không có chứng". Nhà nông thành người làm thuê trên chính ruộng cũ.'+cong(cc,-3)+vung(cc,-6,-2)+fx(cc,Object.assign({purse:b*3,liem:-7},rel(n,12,'được che chở')))}]}},{loc:1}),
/* ---------- thuế ---------- */
QV('thue',{id:'qtv_thue2',t:'Lái buôn trốn thuế chợ',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue2',vai:['thuong_nhan'],nghe:'lái buôn lớn ở chợ',g:'nam',age:R(32,55),tier:2,why:'trốn thuế chợ'});
  return `Lính bắt mấy thuyền hàng của ${esc(n.n)} cập bến lúc nửa đêm, lách trạm thuế. Hắn xin gặp riêng, nói "chỉ chở hàng biếu".`},
 o:(c,d)=>{const n=ng(d);const b=bong(c);return [
  {l:'Thu đủ thuế, phạt gấp đôi theo lệ',f:cc=>'Thuế và tiền phạt vào kho. Các lái buôn khác thôi cập bến đêm.'+cong(cc,6)+vung(cc,0,2)+fx(cc,Object.assign({m:1},rel(n,-15,'bị phạt thuế')))},
  {l:'Tha phạt, đổi lấy việc hắn khai ra các thuyền lậu khác',r:[{eq:0.6,tri:0.4},55],y:cc=>'Hắn khai ba chủ thuyền khác. Tháng sau bắt được cả ba.'+cong(cc,6)+vung(cc,0,3)+fx(cc,rel(n,4,'được tha phạt')),
   n:cc=>'Hắn khai bừa mấy cái tên. Lính đi bắt về tay không.'+cong(cc,1)+fx(cc,Object.assign({tam:-2},rel(n,2,'được tha phạt')))},
  {l:'Thu đủ thuế, tha tiền phạt',f:cc=>'Thuế vào kho đủ. Lái buôn nhớ ơn được tha phạt.'+cong(cc,3)+fx(cc,rel(n,6,'được tha phạt'))},
  {l:'Nhận phần, thả thuyền đi',f:cc=>'Thuyền đi lúc gà gáy. Sổ thuế chợ tháng ấy hụt hẳn.'+cong(cc,-4)+fx(cc,Object.assign({purse:b*2,liem:-6},rel(n,10,'được thả thuyền')))}]}},{loc:1}),
QV('thue',{id:'qtv_thue3',t:'Nha lại thu quá ngạch',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_thue3',vai:['quen'],nghe:'thư lại thu thuế ở nha',g:'nam',age:R(30,52),tier:1,why:'thu lạm của dân'});
  return `Một bà cụ quỳ trước nha, giơ biên lai thuế bị thu gấp rưỡi. Dò ra ${esc(n.n)}, thư lại giữ việc thu, ghi sổ đúng ngạch mà thu thêm bỏ túi.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Trị tội thư lại, trả lại tiền cho dân',f:cc=>'Thư lại bị đánh đòn, đuổi khỏi nha. Phần thu lạm trả về từng nhà.'+cong(cc,6)+vung(cc,6,1)+fx(cc,Object.assign({fame:4},rel(n,-30,'bị trị tội')))},
  {l:'Dán bảng ngạch thuế ở đình từng làng',f:cc=>'Dân biết ngạch, không ai thu thêm được nữa. Mười mấy làng, đi dán mất nửa tháng.'+cong(cc,3)+vung(cc,3,0)+fx(cc,Object.assign({suc:-2},rel(n,-8,'mất đường ăn')))},
  {l:'Bắt thư lại bồi đủ cho người bị thu lạm, giữ hắn lại làm việc',r:[{eq:0.6,mi:0.4},50],y:cc=>'Thư lại bồi đủ, từ đó làm việc cẩn thận, còn mách quan mấy chỗ hổng trong sổ.'+cong(cc,4)+vung(cc,2,0)+fx(cc,rel(n,10,'được giữ lại')),
   n:cc=>'Thư lại bồi đủ rồi thu lạm chỗ khác bù vào.'+cong(cc,1)+vung(cc,-2,0)+fx(cc,rel(n,4,'được giữ lại'))}]}},{loc:1}),
/* ---------- án ---------- */
QV('an',{id:'qtv_an2',t:'Cướp đường',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an2',vai:['doi_thu'],nghe:'đầu đảng toán cướp đường',g:'nam',age:R(28,45),tier:1,main:'vo',why:'chặn đường cướp của'});
  return `Ba tháng liền khách buôn bị chặn ở đường rừng; kẻ cầm đầu là ${esc(n.n)}, mặt có sẹo. Các nhà buôn góp đơn xin dẹp.`},
 o:(c,d)=>{const n=ng(d);const b=bong(c);const tien=b*2;return [
  {l:'Dẫn lính đi phục bắt',r:[{vo:0.5,tri:0.5},60],y:cc=>{if(n)n.oan=(n.oan||0)+1;return 'Phục ba đêm, bắt được cả toán. Đường rừng thông trở lại.'+cong(cc,7)+vung(cc,2,6)+fx(cc,Object.assign({suc:-3,fame:5},rel(n,-35,'bị bắt')))},
   n:cc=>'Toán cướp biết tin trước, bỏ trốn. Lính về tay không.'+cong(cc,0)+vung(cc,0,-1)+fx(cc,{suc:-3,tam:-3})},
  {l:`Treo thưởng cho ai báo tin (${FM(tien)})`,c:()=>tui(c,tien)||G.money()>=tien,f:cc=>{const t=tui(cc,tien);return 'Hai tháng sau có người báo chỗ ẩn. Lính tới bắt được quá nửa toán.'+cong(cc,4)+vung(cc,1,4)+fx(cc,Object.assign(t?{purse:-tien}:{money:-tien},rel(n,-20,'bị báo chỗ ẩn')))}},
  {l:'Dặn khách buôn đi thành đoàn, có lính hộ tống',f:cc=>'Đường rừng bớt vụ cướp, nhưng toán cướp vẫn còn đó.'+cong(cc,1)+vung(cc,0,1)+fx(cc,{tam:-1})}]}},{loc:1}),
QV('an',{id:'qtv_an3',t:'Người già kêu oan trong ngục',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_an3',vai:['lang_gieng'],nghe:'ông lão bị giam vì nợ thuế',g:'nam',age:R(62,75),tier:0,why:'bị giam lâu ngày'});
  return `Trong ngục có ${esc(n.n)}, ông lão bị giam hơn năm vì "nợ thuế đinh" dù có biên lai đã nộp. Cai ngục không có lễ thì không thả.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Xét lại sổ án và biên lai',r:[{tri:0.7,eq:0.3},52],y:cc=>'Biên lai đúng là thật. Ông lão được thả, cai ngục bị phạt bổng. Còn tra ra thêm bốn người bị giam như thế.'+cong(cc,6)+vung(cc,4,0)+fx(cc,Object.assign({fame:4,m:1},rel(n,25,'được thả'))),
   n:cc=>'Sổ án rối, biên lai không khớp số. Phải chờ tháng sau mới xét xong.'+cong(cc,1)+fx(cc,{tam:-2})},
  {l:'Mở cửa ngục cho dân vào nhận mặt người nhà',r:[{eq:0.6,mi:0.4},52],y:cc=>'Người nhà kéo tới, chỉ ra năm người bị giam oan. Ông lão về cùng con cháu.'+cong(cc,5)+vung(cc,5,0)+fx(cc,Object.assign({fame:3},rel(n,20,'được thả'))),
   n:cc=>'Dân kéo vào đông, ngục náo loạn, hai tù nhân nhân lúc ấy trốn mất.'+cong(cc,-2)+vung(cc,1,-3)+fx(cc,Object.assign({tam:-3},rel(n,10,'được thả')))},
  {l:'Thả ông lão ngay, không truy cai ngục',f:cc=>'Ông lão được về. Trong ngục vẫn như cũ.'+cong(cc,2)+fx(cc,rel(n,15,'được thả'))}]}},{loc:1}),
/* ---------- học ---------- */
QV('hoc',{id:'qtv_hoc2',t:'Kỳ khảo hạch học trò',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc2',vai:['quan'],nghe:'quan trên có con đang học',g:'nam',age:R(42,58),tier:4,why:'xin nâng điểm cho con'});
  return `Bài khảo hạch của con trai ${esc(n.n)}, quan có thế trong vùng, đứng gần cuối. Hôm sau có thiệp mời uống trà, "mong thầy xem lại cho kỹ".`},
 o:(c,d)=>{const n=ng(d);const b=bong(c);return [
  {l:'Giữ đúng điểm, giảng riêng cho trò ấy học lại',f:cc=>'Điểm giữ nguyên. Vị quan không vui, nhưng con ông năm sau đỗ thật.'+cong(cc,5)+fx(cc,Object.assign({fame:3,tam:-2},rel(n,-6,'con bị giữ điểm thấp')))},
  {l:'Cho cả lớp thi lại một bài',r:[{tri:0.6,eq:0.4},56],y:cc=>'Thi lại, trò ấy làm khá hơn, lên được hạng giữa. Không ai bắt bẻ được.'+cong(cc,3)+fx(cc,rel(n,4,'con được thi lại')),
   n:cc=>'Thi lại mà bài vẫn kém. Học trò khác xì xào thầy thiên vị.'+cong(cc,-1)+fx(cc,Object.assign({fame:-2},rel(n,-2,'con vẫn kém')))},
  {l:'Nâng điểm, nhận lễ',f:cc=>'Trò ấy lên đầu bảng. Học trò nghèo đứng thứ hai không hiểu vì sao.'+cong(cc,-3)+fx(cc,Object.assign({purse:b*2,liem:-5},rel(n,12,'con được nâng điểm')))}]}}),
QV('hoc',{id:'qtv_hoc3',t:'Nhà học dột nát',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_hoc3',vai:['quy_nhan'],nghe:'nhà giàu trong vùng hay làm việc thiện',g:'nam',age:R(45,65),tier:3,why:'được mời góp sửa nhà học'});
  return `Mái nhà học thủng, tiền sửa xin hai năm chưa có. ${esc(n.n)}, nhà giàu trong vùng, sẵn lòng góp nếu được khắc tên vào bia.`},
 o:(c,d)=>{const n=ng(d);const tien=bong(c)*3;return [
  {l:`Bỏ tiền túi ra sửa (${FM(tien)})`,c:()=>tui(c,tien),f:cc=>'Mái được lợp lại trước Tết. Học trò truyền nhau chuyện thầy bỏ tiền nhà.'+cong(cc,5)+fx(cc,{purse:-tien,fame:5,tam:2})},
  {l:`Mời ${esc(n?n.n:'nhà giàu')} góp, khắc tên vào bia`,r:[{mi:0.5,eq:0.5},50],y:cc=>'Nhà giàu góp đủ, còn xây thêm một gian. Bia ghi tên ông đặt ngay cổng.'+cong(cc,5)+fx(cc,Object.assign({fame:3},rel(n,10,'được khắc tên bia'))),
   n:cc=>'Nhà giàu chỉ góp một phần, đòi đặt bia to hơn cả biển nhà học. Mái sửa được nửa.'+cong(cc,2)+fx(cc,rel(n,-2,'mặc cả chuyện bia'))},
  {l:'Mỗi học trò góp một bó tranh, một buổi công',f:cc=>'Thầy trò cùng lợp mái trong mười ngày. Mái tranh không bền bằng ngói, nhưng kịp mùa mưa.'+cong(cc,3)+fx(cc,{suc:-2,tam:1})},
  {l:'Dời lớp sang đình làng mượn tạm',r:[{eq:0.6,mi:0.4},50],y:cc=>'Làng cho mượn đình. Lớp học không nghỉ buổi nào.'+cong(cc,2)+vung(cc,1,0)+fx(cc,{tam:-1}),
   n:cc=>'Làng đòi tiền dầu đèn, lại hay có hội. Lớp học bữa có bữa không.'+cong(cc,-1)+fx(cc,{tam:-2})}]}},{loc:1}),
/* ---------- giám sát ---------- */
QV('giam',{id:'qtv_giam2',t:'Thư nặc danh',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_giam2',vai:['quan'],nghe:'quan đồng cấp bị tố nhận hối lộ',g:'nam',age:R(38,58),tier:3,why:'bị thư nặc danh tố'});
  return `Một lá thư không ký tố ${esc(n.n)}, quan cùng cấp ở nha bên, nhận ba trăm lạng để thả muối lậu, ghi rõ ngày và chỗ giao bạc.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Âm thầm cho người dò theo lời thư',r:[{tri:0.6,eq:0.4},60],y:cc=>{if(n)n.oan=(n.oan||0)+1;return 'Dò đúng ngày giao bạc, bắt được tận tay. Sớ hặc kèm tang vật dâng lên.'+cong(cc,8)+fx(cc,Object.assign({fame:6},rel(n,-35,'bị bắt quả tang')))},
   n:cc=>'Hôm ấy không ai tới chỗ giao. Có lẽ thư là của kẻ thù người kia. Người kia lại nghe hơi.'+cong(cc,0)+fx(cc,rel(n,-12,'bị dò theo'))},
  {l:'Chuyển thư lên cấp trên',f:cc=>'Thư nằm trên bàn cấp trên một tháng rồi không ai nhắc tới.'+cong(cc,1)+fx(cc,{tam:-1})},
  {l:'Đốt thư, coi như không biết',f:cc=>'Thư cháy thành tro. Ba tháng sau muối lậu tràn chợ.'+cong(cc,-3)+fx(cc,{liem:-3})}]}}),
QV('giam',{id:'qtv_giam3',t:'Cấp trên nhắn bỏ qua',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_giam3',vai:['quan'],nghe:'quan coi kho người cùng phe với cấp trên',g:'nam',age:R(40,60),tier:3,why:'bị dò sai phạm'});const sup=c.flags.qtSup&&G.tie.get(c.flags.qtSup);d.sup=sup?sup.id:null;
  return `Đang lập sổ hặc ${esc(n.n)} vì hao hụt kho thì ${sup?esc(sup.n):'cấp trên'} nhắn: người ấy "là người của mình", nên xử trong nhà.`},
 o:(c,d)=>{const n=ng(d);const sup=d.sup&&G.tie.get(d.sup);return [
  {l:'Vẫn dâng sớ hặc',f:cc=>{if(n)n.oan=(n.oan||0)+1;return 'Sớ dâng lên. Người kia bị phạt bổng một năm, cấp trên thì lạnh nhạt hẳn.'+cong(cc,5)+fx(cc,Object.assign({fame:5},QH(n&&G.tie.rel(n,-25,'bị hặc'),sup&&G.tie.rel(sup,-12,'không nghe lời nhắn'))))}},
  {l:'Hặc nhẹ, chỉ đòi bù kho',f:cc=>'Kho được bù đủ, sớ chỉ ghi "sơ suất". Cấp trên gật gù.'+cong(cc,2)+fx(cc,QH(n&&G.tie.rel(n,2,'chỉ bị đòi bù kho'),sup&&G.tie.rel(sup,4,'biết điều')))},
  {l:'Lặng lẽ tìm xem cấp trên có dính phần hao hụt không',r:[{tri:0.7,eq:0.3},60],y:cc=>'Sổ cho thấy cấp trên có nhận phần. Cấp trên thôi nhắn, người kia phải bù kho và bị hặc.'+cong(cc,5)+fx(cc,QH(n&&G.tie.rel(n,-20,'bị hặc'),sup&&G.tie.rel(sup,-6,'bị nắm thóp'))),
   n:cc=>'Không ra gì. Cấp trên biết mình dò cả mình.'+cong(cc,0)+fx(cc,Object.assign({tam:-3},QH(sup&&G.tie.rel(sup,-20,'bị cấp dưới dò'))))},
  {l:'Gác sổ lại',f:cc=>'Sổ hặc gác vào ngăn bàn. Cấp trên mời tới dự tiệc tháng sau.'+cong(cc,-3)+fx(cc,Object.assign({liem:-4},QH(n&&G.tie.rel(n,8,'được bỏ qua'),sup&&G.tie.rel(sup,8,'nghe lời'))))}]}}),
/* ---------- giấy tờ, trạm dịch, đón sứ ---------- */
QV('kinh',{id:'qtv_kinh2',t:'Quan khách đòi tiếp đãi',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_kinh2',vai:['quan'],nghe:'quan khách đi công cán ngang qua',g:'nam',age:R(40,60),tier:4,why:'đòi tiếp đãi'});
  return `${esc(n.n)}, quan đi công cán, dừng chân. Lệ chỉ cấp ngựa, cơm, chỗ nghỉ; người hầu của ông đòi thêm rượu, ngựa tốt và "lộ phí".`},
 o:(c,d)=>{const n=ng(d);const b=bong(c);const tien=b;return [
  {l:'Tiếp đúng lệ, không hơn',f:cc=>'Quan khách hừ một tiếng rồi đi. Sổ chi trạm năm nay không hụt.'+cong(cc,4)+fx(cc,rel(n,-8,'bị tiếp đúng lệ'))},
  {l:`Bỏ tiền túi đãi thêm (${FM(tien)})`,c:()=>tui(c,tien),f:cc=>'Quan khách vui vẻ, hứa sẽ nói tốt cho khi về kinh.'+cong(cc,1)+fx(cc,Object.assign({purse:-tien},rel(n,12,'được đãi hậu')))},
  {l:'Lấy tiền công của trạm ra chiều khách',f:cc=>'Khách đi vui. Cuối năm sổ chi trạm hụt, phu trạm bị bớt gạo.'+cong(cc,-3)+vung(cc,-1,0)+fx(cc,Object.assign({liem:-3},rel(n,8,'được đãi')))}]}},{loc:1}),
QV('kinh',{id:'qtv_kinh3',t:'Sổ sách thất lạc',
 x:(c,d)=>{const n=npc(c,d,{key:'qtv_kinh3',vai:['quen'],nghe:'thư lại giữ kho sổ',g:'nam',age:R(30,55),tier:1,why:'bị nghi làm mất sổ'});
  return `Cấp trên đòi sổ năm năm trước mà kho không còn. ${esc(n.n)}, thư lại giữ kho, nói chuột cắn; có người thấy hắn mang sổ ra lúc tối.`},
 o:(c,d)=>{const n=ng(d);return [
  {l:'Chép lại từ sổ gốc ở các nơi',f:cc=>'Hai tuần lục lọi khắp các nha, chép lại được đủ. Cấp trên khen là chu đáo.'+cong(cc,5)+fx(cc,{suc:-3,tam:-2,m:1})},
  {l:'Tra hỏi thư lại giữ kho',r:[{eq:0.6,tri:0.4},55],y:cc=>'Thư lại khai đã bán sổ cho một nhà muốn xóa dấu nợ. Sổ đòi lại được, nhà kia bị phạt.'+cong(cc,6)+fx(cc,Object.assign({fame:3},rel(n,-25,'bị tra ra'))),
   n:cc=>'Thư lại khăng khăng là chuột cắn. Không có chứng, đành thôi.'+cong(cc,0)+fx(cc,Object.assign({tam:-2},rel(n,-8,'bị nghi')))},
  {l:'Báo lên là sổ đã mục, nhận lỗi',f:cc=>'Cấp trên quở trách, ghi vào hồ sơ.'+cong(cc,-3)+fx(cc,{tam:-2})}]}})
];
});
