/* Bách Niên Thế Gia · 7.0.0-d.1.5.132 · THỦY CHIẾN VÀ VÙNG CÁT CỨ: VIỆC CỦA NGƯỜI NHÀ (world-thuy.js, world-lykhai.js hẹn).
   thc_tran: người nhà đi lính ra trận thủy tháng sau. Đi thuyền đầu, lo thuyền lửa, tải lương hay giữ thuyền giữa; người cầm ghế thủy sư còn chọn chờ con nước. Vai ghi vào w.bien.hen.nha, sức góp vào w.bien.hen.mod, kết quả do world-thuy.js tính khi đánh.
   thc_phong_toa: nhà buôn ở khu ven biển bị chặn biển. Chở đêm, đi đường bộ, góp thuyền cho thủy quân, hay găm hàng.
   thc_cuop_bo: thủy quân địch lên bờ cướp khu nhà ở. Bỏ của chạy người, giữ cổng, nộp chuộc, hay đốt thuyền.
   lk_nha: khu nhà ở bị cát cứ. Góp lương cho thủ lĩnh, ngầm báo triều đình, khuyên xin tự trị, hay đứng ngoài. Đứng về phía nào ghi ở c.flags.lkTheo, kết cục do world-lykhai.js (ketNha) tính.
   lk_quan: người nhà làm quan ở khu ấy. Theo, giả theo mà mở cổng, hay giữ ấn không theo.
   lk_trieu_nghi: quan văn từ Ngũ phẩm ở kinh bàn cách xử. Dẹp, cho tự trị, giảm thuế phát chẩn, hay im. */
window.EVF=window.EVF||[];
window.EVF.push(G=>{
const {fx,esc,R}=G;const S=()=>G.S();const m=v=>G.mm(v);const FM=v=>G.fmtMoney(v);const N=c=>esc(c.given);
const TH=()=>window.BN_THUY;const LK=()=>window.BN_LK;
const tra=(ten,txt,tot)=>`<span class="fx"><span class="${tot?'up':'down'}">${ten} ${txt}</span></span>`;
const thoi=[{l:'Thôi',f:()=>''}];
const war=d=>d&&(S().w&&S().w.wars||[]).find(w=>w.id===d.w)||null;
const hen=d=>{const w=war(d);const h=w&&w.bien&&w.bien.hen;return h&&h.t===d.t?h:null};
const tn=n=>esc(TH().tenN(n));const tp=p=>esc(TH().tenP(p));
const nuoc=n=>S().kt&&S().kt.n&&S().kt.n[n]||null;const khu=p=>S().kt&&S().kt.k&&S().kt.k[p]||null;
const doiKhu=(p,k,v,ten)=>{const x=khu(p);if(!x||!v)return '';x[k]=Math.max(0,Math.min(100,(x[k]||0)+v));return tra(ten+' ở '+tp(p),v>0?'tăng':'giảm',v>0)};
const vung=d=>d&&LK()?LK().tim(d.id):null;const chu=z=>z?LK().thuLinh(z):null;const song=z=>{const n=chu(z);return !!n&&n.dead==null&&n.ok!==0};
const rel=(n,v,why)=>{if(n&&G.tie)G.tie.rel(n,v,why)};
const thuySu=c=>/^(daithuy|thuydedoc|thuysuPho)/.test(String(c.seat||''));
const chon=(c,d,vai,mod)=>{const h=hen(d);if(!h)return '';const z=(h.nha||[]).find(q=>q.id===c.id);if(z)z.vai=vai;if(mod){h.mod[d.n]=(h.mod[d.n]||0)+mod;return tra('Thế trận thủy quân '+tn(d.n),mod>0?'thêm vững':'kém đi',mod>0)}return ''};
const ganDay=(z,phe,c,quan)=>{c.flags.lkTheo={id:z.id,phe,quan:quan?1:0,t:S().t}};
const lucLK=(z,v)=>{z.the=Math.max(5,Math.min(100,z.the+v));return tra('Thế của '+esc(z.ten),v>0?'mạnh thêm':'yếu đi',v<0===(z.n===LK().nhaNat()))};
return [
{id:'thc_tran',t:'Sắp đánh thủy',k:'Quân ngũ',job:['quan_ngu'],fixed:1,tags:{},
 c:(c,d)=>!!hen(d)&&c.job==='quan_ngu'&&!(c.flags&&c.flags.tuBinh),
 x:(c,d)=>{const h=hen(d);if(!h)return 'Thuyền đã về bến.';const dich=h.phe===d.n?h.thu:h.phe;return h.phe===d.n?`Thủy quân ${tn(d.n)} kéo ra ${tp(h.p)}, tháng tới đụng thuyền ${tn(dich)}. ${N(c)} đứng trên boong, gió mặn rát mặt, chờ chia việc.`:`Đèn hiệu ngoài khơi báo thuyền ${tn(dich)} đang tới ${tp(h.p)}. Cả bến nhổ neo ra chặn, ${N(c)} chờ chia việc.`},
 o:(c,d)=>{if(!hen(d))return thoi;const L=[
  {l:'Xin đi thuyền đầu, áp mạn mà đánh',f:cc=>'Tên mình được viết lên lá cờ thuyền đầu.'+chon(cc,d,'xung',0.08)+fx(cc,{tam:-2,fame:1})},
  {l:'Lo mấy chiếc thuyền lửa, đợi gió xuôi thì thả',r:[{tri:0.7,khau:0.2},58],
   y:cc=>'Rơm tẩm dầu chất đầy khoang, người xem gió gật đầu: đêm ấy gió xuôi.'+chon(cc,d,'hoa',0.14)+fx(cc,{tri:1}),
   n:cc=>'Một chiếc bén lửa ngay trong bến, cháy lan sang thuyền nhà.'+chon(cc,d,'hoa',-0.06)+fx(cc,{tam:-5,suc:-R(3,6)})},
  {l:'Nhận việc tải lương, chở người bị thương',f:cc=>'Việc không ai tranh. Thuyền tải đi sau cùng, về cũng sau cùng.'+chon(cc,d,'luong',0)+fx(cc,{tam:2,fame:-1})},
  {l:'Giữ thuyền giữa, theo hiệu cờ mà đánh',f:cc=>'Trống lệnh đánh nhịp, tay lái giữ đúng hàng.'+chon(cc,d,'giu',0.03)+fx(cc,{suc:-2})}];
  if(thuySu(c))L.push({l:'Cầm quân chờ con nước ròng rồi mới đánh',r:[{tri:0.8,muu:0.3},62],
   y:cc=>'Nước rút, thuyền lớn của địch mắc cạn, thuyền mình nhẹ vây kín.'+chon(cc,d,'giu',0.25)+fx(cc,{fame:4}),
   n:cc=>'Chờ lâu quá, quan trên trách nhút nhát, quân nản.'+chon(cc,d,'giu',-0.1)+fx(cc,{fame:-4,tam:-5})});
  return L}},
{id:'thc_phong_toa',t:'Cửa biển bị chặn',k:'Thời thế',fixed:1,tags:{},
 c:(c,d)=>{const w=war(d);return !!w&&!!TH().chu(w)&&TH().chu(w)!==TH().nhaNat()&&!c.away},
 x:(c,d)=>{const w=war(d);if(!w||!TH().chu(w))return 'Cửa biển đã thông.';return `Thuyền chiến ${tn(TH().chu(w))} đậu ngoài khơi ${tp(S().loc.p)}, ghe buôn không ra vào được. Hàng của ${N(c)} nằm ứ, muối và cá khô trong chợ tăng giá từng ngày.`},
 o:(c,d)=>{const w=war(d);if(!w||!TH().chu(w))return thoi;const v=m(12),b=m(16);return [
  {l:'Thuê ghe nhỏ chở hàng lúc nửa đêm',r:[{vo:0.3,tri:0.5,eq:0.2},58],
   y:cc=>'Ba đêm không trăng, hàng qua lọt, bán được giá gấp rưỡi.'+fx(cc,{purse:m(20),tam:-2}),
   n:cc=>'Thuyền tuần bắt gặp, ghe bị đâm vỡ, hàng trôi hết.'+fx(cc,{purse:-m(10),suc:-R(5,9),tam:-6})},
  {l:`Thuê phu gánh hàng đi đường núi (${FM(v)})`,c:()=>G.money()>=v,f:cc=>'Đường xa, phu đòi công cao, nhưng khách quen không bỏ mình mà đi.'+fx(cc,{money:-v,fame:3,eq:1})},
  {l:`Góp tiền sắm hai chiếc thuyền cho thủy quân (${FM(b)})`,c:()=>G.money()>=b,f:cc=>{const o=nuoc(TH().nhaNat());if(o)o.thuyen=(o.thuyen||0)+2;return 'Thuyền mới sơn đen, đầu mũi khắc tên người góp.'+tra('Thuyền chiến '+tn(TH().nhaNat()),'thêm 2 chiếc',true)+fx(cc,{money:-b,fame:8,cfame:4})}},
  {l:'Găm hàng lại, đợi giá lên rồi bán',f:cc=>'Một tháng sau bán ra, lời gấp đôi. Người mua trả tiền mà không chào.'+doiKhu(S().loc.p,'long',-1,'Lòng dân')+fx(cc,{purse:m(8),fame:-5})}]}},
{id:'thc_cuop_bo',t:'Giặc lên bờ',k:'Chiến sự',fixed:1,tags:{},
 c:(c,d)=>!!d&&!!d.n&&S().loc.p===d.p&&c.id===S().head,
 x:(c,d)=>`Sau trận thua ngoài khơi, thuyền ${tn(d.n)} cập bờ ${tp(d.p)}. Khói bốc từ phía bến, lính giặc vào từng nhà vét thóc. Tiếng chân đã tới đầu ngõ nhà ${N(c)}.`,
 o:(c,d)=>{const s=S();const mat=Math.max(m(6),Math.round(Math.max(0,s.money)*0.12));const v=m(18);return [
  {l:'Bỏ của, dắt cả nhà chạy lên đồi',f:cc=>'Ba ngày sau mới dám về. Cửa bị phá, hòm rương trống không, người thì đủ cả.'+fx(cc,{quy:-Math.min(mat,Math.max(0,s.money)),tam:-5})},
  {l:'Chặn cổng, gậy gộc mà giữ nhà',r:[{vo:0.7,suc:0.3},60],
   y:cc=>'Toán lính thấy nhà có người giỏi võ thì bỏ qua, tìm nhà khác.'+fx(cc,{fame:8,suc:-R(4,8)}),
   n:cc=>'Đánh không lại. Nhà bị vét, người bị chém một nhát vào tay.'+fx(cc,{quy:-Math.min(Math.round(mat*0.6),Math.max(0,s.money)),suc:-R(14,22),tam:-5})},
  {l:`Bưng bạc ra đầu ngõ nộp chuộc (${FM(v)})`,c:()=>G.money()>=v,f:cc=>'Viên đội cầm bạc, cắm một lá cờ trước cổng, không ai vào nữa. Láng giềng nhìn thấy cả.'+fx(cc,{quy:-v,fame:-6})},
  {l:'Rủ mấy người quen nghề nước ra đốt thuyền giặc',r:[{tri:0.4,vo:0.5},68],
   y:cc=>{const o=nuoc(d.n);if(o)o.thuyen=Math.max(0,(o.thuyen||0)-3);return 'Ba chiếc thuyền cháy sáng rực mặt nước, giặc hốt hoảng lui ra khơi.'+tra('Thuyền chiến '+tn(d.n),'mất 3 chiếc',true)+fx(cc,{fame:14,cfame:6,suc:-R(4,8)})},
   n:cc=>'Lính canh thuyền bắn ra, hai người không về. Mình trúng tên ở vai.'+fx(cc,{suc:-R(18,26),tam:-10})}]}},
{id:'lk_nha',t:'Đất này đổi chủ',k:'Thời thế',fixed:1,tags:{},
 c:(c,d)=>{const z=vung(d);return !!z&&z.pha==='cu'&&z.p===S().loc.p&&c.id===S().head&&song(z)},
 x:(c,d)=>{const z=vung(d);if(!z||!chu(z))return 'Chuyện đã yên.';return `${esc(z.ten)}, ${esc(z.chuc)}, đóng cổng ${tp(z.p)}, đuổi người thu thuế của ${esc(LK().tenN(z.n))}. Gốc việc là ${esc(z.why)}. Hôm nay người ấy mời các nhà có tiếng tới, hỏi ${N(c)} đứng về bên nào. Từ nay thuế nộp cho vùng cát cứ, nặng hơn trước.`},
 o:(c,d)=>{const z=vung(d);if(!z||!song(z))return thoi;const n=chu(z);const v=m(20);return [
  {l:`Góp lương nuôi quân cho ${z.ten} (${FM(v)})`,c:()=>G.money()>=v,f:cc=>{ganDay(z,'theo',cc);rel(n,25,'góp lương lúc mới nổi lên');const them=Math.round(z.quan*0.05)+50;z.quan+=them;return `${esc(z.ten)} nắm tay mình giữa sân, gọi là người nhà. Sổ góp lương ghi tên mình dòng đầu.`+lucLK(z,4)+fx(cc,{quy:-v,cfame:3})}},
  {l:'Ngầm gửi người báo tin quân trại cho triều đình',r:[{muu:0.5,tri:0.5},60],
   y:cc=>{ganDay(z,'trieu',cc);z.mod-=0.18;return 'Người đưa thư giấu bản vẽ trong ống tre, đi lọt ba trạm gác.'+tra('Sức giữ thành của '+esc(z.ten),'yếu đi',true)+fx(cc,{tam:-3})},
   n:cc=>{rel(n,-45,'bắt được người đưa thư');return `Người đưa thư bị bắt ở trạm thứ hai. ${esc(z.ten)} không giết mình, chỉ cho lính đóng ngay trong sân nhà nửa năm.`+fx(cc,{suc:-R(6,10),tam:-10})}},
  {l:`Khuyên ${z.ten} dâng biểu xin tự trị, đừng đánh tới cùng`,r:[{khau:0.6,eq:0.6},62],
   y:cc=>{z.lenh='an';rel(n,8,'khuyên đường lui');return 'Người ấy ngồi im rất lâu, rồi gọi thư lại vào thảo biểu.'+tra(tp(z.p),'xin được tự trị',true)+fx(cc,{fame:8,eq:1})},
   n:cc=>{rel(n,-12,'bị khuyên hàng');return '"Nhà ngươi sợ thì cứ nói là sợ." Cả sảnh cười ồ.'+fx(cc,{fame:-4,tam:-4})}},
  {l:'Xin đứng ngoài, nhà chỉ lo làm ăn',f:cc=>{rel(n,-8,'không chịu đứng về bên nào');return 'Không ai ép. Nhưng từ hôm ấy, việc gì trong vùng cũng không ai gọi tới nhà mình.'+fx(cc,{cfame:-3,tam:-2})}}]}},
{id:'lk_quan',t:'Ấn quan giữa vùng cát cứ',k:'Quan trường',job:['quan'],fixed:1,tags:{},
 c:(c,d)=>{const z=vung(d);return !!z&&z.pha==='cu'&&c.job==='quan'&&!!c.seat&&song(z)},
 x:(c,d)=>{const z=vung(d);if(!z||!chu(z))return 'Chuyện đã yên.';return `${esc(z.ten)}, ${esc(z.chuc)}, chiếm ${tp(z.p)} cát cứ. Nha môn của ${N(c)} bị lính vây, người ấy vào ngồi ghế khách: "Giữ chức cũ, nộp thuế cho ta. Hay muốn làm trung thần?"`},
 o:(c,d)=>{const z=vung(d);if(!z||!song(z))return thoi;const n=chu(z);return [
  {l:`Nhận chức của ${z.ten}`,f:cc=>{ganDay(z,'theo',cc,1);rel(n,30,'nhận chức dưới tay mình');return 'Con dấu vẫn con dấu cũ, chỉ chiếu chỉ là không còn tới nữa.'+lucLK(z,5)+fx(cc,{purse:m(40),fav:-15,fame:-5})}},
  {l:'Giả theo, chờ quân triều đình tới thì mở cổng',r:[{muu:0.6,eq:0.5},60],
   y:cc=>{ganDay(z,'trieu',cc,1);z.mod-=0.3;return 'Trong sổ trực đêm, mình đã xếp sẵn người của mình giữ cổng nam.'+tra('Sức giữ thành của '+esc(z.ten),'yếu hẳn',true)+fx(cc,{tam:-6,risk:3})},
   n:cc=>{rel(n,-50,'giả theo mà làm nội ứng');return 'Một tên lính canh cổng khai ra. Mình bị đánh giữa sân nha, giam ba tháng.'+fx(cc,{suc:-R(14,22),tam:-8,fav:4})}},
  {l:'Giữ ấn không giao, mặc cho lính vây',f:cc=>{ganDay(z,'trieu',cc,1);rel(n,-15,'không chịu theo');return 'Cơm đưa vào ngày một bữa. Tiếng đồn viên quan không chịu quỳ lan ra khắp chợ.'+fx(cc,{suc:-R(8,12),tam:-5,fame:10,fav:8})}}]}},
{id:'lk_trieu_nghi',t:'Bàn việc vùng cát cứ',k:'Quan trường',job:['quan'],fixed:1,tags:{},
 c:(c,d)=>{const z=vung(d);return !!z&&z.pha==='cu'&&c.job==='quan'&&!!c.seat&&song(z)},
 x:(c,d)=>{const z=vung(d);if(!z||!chu(z))return 'Chuyện đã yên.';return `Tin tới triều: ${esc(z.ten)}, ${esc(z.chuc)}, chiếm ${tp(z.p)} không nộp thuế, gốc việc là ${esc(z.why)}. Trong tay người ấy có chừng ${Math.max(100,Math.round(z.quan/100)*100).toLocaleString('vi-VN')} quân. Buổi chầu, đến lượt ${N(c)} nói.`},
 o:(c,d)=>{const z=vung(d);if(!z||!song(z))return thoi;const n=chu(z);const o=nuoc(z.n);return [
  {l:'Xin phát binh dẹp ngay',f:cc=>{z.lenh='dep';z.next=Math.min(z.next,S().t+2);rel(n,-15,'xin phát binh đánh mình');return 'Chiếu xuất quân ra ngay hôm ấy. Phe văn thì thầm rằng máu dân sẽ chảy.'+tra('Quân triều đình','đánh '+tp(z.p)+' sớm và mạnh hơn',true)+fx(cc,{fav:4,fame:-5})}},
  {l:'Xin cho tự trị, thu nửa thuế còn hơn mất cả',r:[{khau:0.6,tri:0.5},62],
   y:cc=>{z.lenh='an';rel(n,15,'nói giúp trước triều đình');return 'Nói tới số bạc đánh trận thì cả điện im phăng phắc. Sứ giả lên đường.'+tra('Triều đình','nghiêng về cho tự trị',true)+fx(cc,{fame:7,fav:-2})},
   n:cc=>'"Hôm nay cho một vùng, mai cả nước đều xin!" Mình lui về hàng, mặt nóng ran.'+fx(cc,{fav:-6,risk:4})},
  {l:'Xin giảm thuế, phát chẩn cho dân vùng ấy trước đã',f:cc=>{let t='';const x=khu(z.p);if(o&&x){const bac=Math.round(x.dan*0.03);o.bac-=bac;x.kho+=bac;t=tra('Quốc khố','chi '+bac.toLocaleString('vi-VN')+' lạng',false)+doiKhu(z.p,'long',8,'Lòng dân')+lucLK(z,-10)}return 'Thóc chở tới tận chân cổng thành. Dân trong ấy nhận thóc, rồi nhìn lại lá cờ trên cổng.'+t+fx(cc,{fame:5,fav:-4})}},
  {l:'Nói nước đôi, để người khác quyết',f:cc=>'Buổi chầu tan mà chưa ra chiếu nào.'+fx(cc,{fav:-1,tam:-2})}]}}
];});
