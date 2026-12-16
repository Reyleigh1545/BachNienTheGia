/* Bách Niên Thế Gia · 7.0.0-d.1.5.97 · HỘP CHO ĐOÀN NGƯỜI CÓ LỘ TRÌNH VÀ NGƯỜI NHÀ THEO ĐẠO QUÂN (chủ dự án 7/12, Tin 39: "làm tiếp đợt tiếp theo và phần việc còn thiếu").
   wlo_*  : đoàn người của world-lo.js đi vào khu nhà mình (thương đoàn, quan đi nhậm, sứ đoàn, toán cướp, đệ tử phái, tào vận). Người cầm đầu là NPC thật (BN_WLO.npOf),
            lựa chọn đổi thật tiền, quan hệ, sức ổ cướp, kho khu, lương đoàn tào vận.
   wq_xuat_quan : người nhà làm quan võ được gọi theo đạo quân thật (world-quan.js theoQuan); chọn vai, vai quyết định chiến công lúc dã chiến, hạ thành, lui quân.
   wq_cuop_bien : đạo quân nhỏ của xung đột biên giới cướp phá khu nhà mình. */
window.EVF.push(G=>{
const {R,fx,esc}=G;const S=()=>G.S();const N=c=>esc(c.given);const m=v=>G.mm(v);const FM=v=>G.fmtMoney(v);
const tra=(ten,v)=>`<span class="fx"><span class="${v>=0?'up':'down'}">${ten} ${v>=0?'+':'−'}${Math.abs(v)}</span></span>`;
const LO=d=>window.BN_WLO&&d&&window.BN_WLO.cua(d.lo);
const DAO=d=>window.BN_WQ&&d&&window.BN_WQ.daoCua(d.dao);
const tenP=p=>esc((window.D.PROV[p]||{}).n||p);const tenN=n=>esc((window.D.NAT[n]||{}).n||n);
const npc=(c,d,o)=>{const n=window.BN_WLO.npOf(o,c);if(n)d.npc=n.id;return n};
const ten=n=>n?esc(n.n):'người cầm đầu';
const rel=(n,v,why)=>n&&G.tie&&G.tie.rel?{qh:G.tie.rel(n,v,why)}:{};
const FZ=o=>o&&o.fz&&window.BN_TL?window.BN_TL.lay(o.fz):null;
const fzRel=(f,v)=>{if(!f)return '';f.rel=Math.max(-100,Math.min(100,(f.rel||0)+v));return tra('Quan hệ với '+f.n,v)};
const fzPow=(f,v)=>{if(!f)return '';f.pow=Math.max(1,Math.min(100,(f.pow||0)+v));return tra('Thế '+f.n,v)};
const KHU=p=>{try{const k=G.kt.ensure?G.kt.ensure():S().kt;return k&&k.k&&k.k[p]}catch(e){return null}};
const co=v=>G.money()>=v;
const ev=(id,t,x,o)=>({id,t,k:'Đường xa',fixed:1,tags:{},c:(c,d)=>!!LO(d),x:(c,d)=>{const L=LO(d);return L?x(c,d,L):'Đoàn người đã đi qua.'},o:(c,d)=>{const L=LO(d);return L?o(c,d,L):[{l:'Thôi',f:()=>''}]}});
return [
/* ---------- thương đoàn ---------- */
ev('wlo_buon','Thương đoàn ghé qua',(c,d,o)=>{const n=npc(c,d,o);return `Một thương đoàn ${o.xe} xe chở ${esc(o.hang)} từ ${tenP(o.tu)} đi ${tenP(o.muc)} dừng chân ở đầu khu. Chủ đoàn là ${ten(n)}, hỏi chỗ trọ cho người và ngựa, tiện thể rao bán ít hàng.`},
 (c,d,o)=>{const n=npc(c,d,o);const v1=m(4),v2=m(10);return [
  {l:`Mua một xe hàng về bán lại (${FM(v1)})`,c:()=>co(v1)&&!['quan','nguy','vua'].includes(c.job), /* d.1.5.112: quan không buôn bán */r:[{_g:1,tri:0.4,eq:0.5},55],y:cc=>{const lai=Math.round(v1*(0.3+Math.random()*0.4));return `Hàng ${esc(o.hang)} ở vùng mình hiếm, bán lại được lời.`+fx(cc,Object.assign({money:lai},rel(n,4,'mua hàng')))},n:cc=>{const lo=Math.round(v1*(0.2+Math.random()*0.3));return 'Hàng lẫn đồ kém, bán lại chịu lỗ.'+fx(cc,{money:-lo,tam:-3})}},
  {l:'Mời cả đoàn vào nghỉ, đãi một bữa',f:cc=>{const v=m(1);return `${ten(n)} nhớ nhà mình là chỗ dừng chân tử tế trên tuyến này.`+fx(cc,Object.assign({money:-v,fame:3},rel(n,12,'đãi thương đoàn')))}},
  {l:`Góp vốn vào chuyến hàng (${FM(v2)})`,c:()=>co(v2),f:cc=>{G.later(cc,'wlo_buon_ve',R(8,14),{npc:n&&n.id,von:v2,hang:o.hang});return `${ten(n)} ghi tên nhà mình vào sổ góp vốn, hẹn chuyến sau quay về chia lời.`+fx(cc,Object.assign({money:-v2},rel(n,8,'góp vốn')))}},
  {l:'Chỉ chỉ đường rồi thôi',f:cc=>'Đoàn xe đi khuất ở cuối đường.'}]}),
{id:'wlo_buon_ve',t:'Chủ thương đoàn quay lại',k:'Đường xa',fixed:1,tags:{},
 x:(c,d)=>{const n=d.npc&&G.np.get(d.npc);const song=n&&n.ok!==0&&n.dead==null;d.ok=song&&Math.random()<0.72;return song?(d.ok?`${esc(n.n)} quay lại sau chuyến ${esc(d.hang)}, mở sổ chia lời đúng phần nhà mình góp.`:`${esc(n.n)} quay lại, mặt rầu rĩ: chuyến ${esc(d.hang)} gặp nạn dọc đường, hàng mất quá nửa.`):`Nghe tin chủ thương đoàn từng nhận vốn của nhà mình đã không còn. Phần vốn góp coi như mất.`},
 o:(c,d)=>{const n=d.npc&&G.np.get(d.npc);const v=d.von||0;return d.ok?[{l:'Nhận phần lời',f:cc=>'Chuyến buôn trót lọt.'+fx(cc,Object.assign({money:Math.round(v*(1.3+Math.random()*0.4))},rel(n,6,'chia lời sòng phẳng')))},
  {l:'Để lại vốn cho chuyến sau',f:cc=>{G.later(cc,'wlo_buon_ve',R(10,16),{npc:d.npc,von:Math.round(v*1.4),hang:d.hang});return 'Vốn và lời để lại, hẹn chuyến sau.'+fx(cc,rel(n,8,'tin cậy để vốn'))}}]
  :[{l:'Nhận lại phần còn sót',f:cc=>n&&n.ok!==0&&n.dead==null?'Mất phần lớn số vốn.'+fx(cc,Object.assign({money:Math.round(v*0.35)},rel(n,3,'chia lỗ'))):'Không đòi được ai.'+fx(cc,{tam:-4})},
   {l:'Thôi, không đòi',f:cc=>'Coi như của đi thay người.'+fx(cc,Object.assign({tam:-2,fame:2},rel(n,10,'không đòi vốn')))}]}},
/* ---------- quan đi nhậm ---------- */
ev('wlo_quan','Quan mới đi nhậm chức qua',(c,d,o)=>{const n=npc(c,d,o);const tg=window.D.OFFICES[o.key.split('|')[0]];return `Kiệu quan và đoàn tùy tùng đi ngang khu nhà mình. Người ngồi kiệu là ${ten(n)}, đang trên đường từ ${tenP(o.tu)} tới ${tenP(o.muc)} nhậm chức ${esc(tg?tg.n:'quan')}.`},
 (c,d,o)=>{const n=npc(c,d,o);const v=m(5);const L=[
  {l:`Ra đón ở đầu đường, biếu lễ đi đường (${FM(v)})`,c:()=>co(v),f:cc=>`${ten(n)} nhận lễ, hỏi tên họ nhà mình.`+fx(cc,Object.assign({money:-v},rel(n,15,'đón đường biếu lễ')))},
  {l:'Mời quan dừng chân nghỉ ngựa, trò chuyện',gia:1,r:[{_g:1,eq:0.6,mi:0.4},55],y:cc=>`Hai bên trò chuyện hợp chuyện, ${ten(n)} hẹn có dịp sẽ thư từ.`+fx(cc,Object.assign({money:-m(1),fame:3},rel(n,12,'mời nghỉ chân'))),n:cc=>'Quan đi vội, chỉ gật đầu rồi lên kiệu.'+fx(cc,{money:-m(1)})},
  {l:'Đứng xem như mọi người',f:cc=>'Đoàn kiệu đi qua trong tiếng chiêng mở đường.'}];
  if(c.job==='quan'&&c.seat)L.splice(2,0,{l:'Lấy danh nghĩa đồng liêu ra chào',f:cc=>'Hai bên chào nhau theo lễ đồng triều.'+fx(cc,rel(n,8,'đồng liêu chào đường'))});return L}),
/* ---------- sứ đoàn ---------- */
ev('wlo_su','Sứ đoàn đi ngang',(c,d,o)=>{const n=npc(c,d,o);return `Sứ đoàn ${tenN(o.nuoc)} đi lên kinh, nghỉ lại ở khu nhà mình. Chánh sứ là ${ten(n)}. Tùy tùng mang theo nhiều thổ sản lạ, người trong khu kéo tới xem.`},
 (c,d,o)=>{const n=npc(c,d,o);const v=m(6);const L=[
  {l:`Đổi mua thổ sản của tùy tùng (${FM(v)})`,c:()=>co(v),r:[{_g:1,tri:0.5,eq:0.5},50],y:cc=>`Mua được món hàng lạ, có người trả giá gấp rưỡi.`+fx(cc,{money:Math.round(v*0.5)}),n:cc=>'Hàng lạ nhưng không ai mua lại, đành để trong nhà.'+fx(cc,{money:-Math.round(v*0.5)})},
  {l:'Mời chánh sứ dùng trà',gia:1,r:[{_g:1,eq:0.6,mi:0.4},50],y:cc=>`${ten(n)} kể nhiều chuyện ở ${tenN(o.nuoc)}.`+fx(cc,Object.assign({money:-m(1),fame:4,tri:1},rel(n,12,'mời trà'))),n:cc=>'Hai bên bất đồng ngôn ngữ, buổi trà ngượng ngập.'+fx(cc,{money:-m(1),tam:-2})},
  {l:'Tránh xa, sợ dính chuyện với người ngoại quốc',f:cc=>'Nhà đóng cửa tới khi sứ đoàn đi.'}];
  const tt=G.alive().filter(p=>G.inClan(p)&&!p.away&&G.age(p)>=16&&(p.tri||0)>=75).sort((a,b)=>b.tri-a.tri)[0];
  if(tt)L.splice(2,0,{l:`Để ${tt.given} xin theo làm người viết thư, thông ngôn một chặng`,r:[{_g:1,tri:0.8,eq:0.3},48],y:cc=>`${esc(tt.given)} làm việc chu đáo, được chánh sứ trả công và khen.`+fx(tt,Object.assign({purse:m(3),fame:6,tri:1},rel(n,15,'giúp việc sứ đoàn'))),n:cc=>`${esc(tt.given)} viết sai một chữ trong thư, bị trách nặng lời.`+fx(tt,{tam:-5,fame:-2})});return L}),
/* ---------- toán cướp ---------- */
ev('wlo_cuop','Toán cướp đi ngang',(c,d,o)=>{const n=npc(c,d,o);const f=FZ(o);return `Chừng ${o.ng} tên ${f?'của '+esc(f.n):'cướp'} kéo qua khu nhà mình, nhắm đánh ${tenP(o.muc)}. Kẻ cầm đầu toán là ${ten(n)}. Chúng dừng lại ở đầu đường, đòi các nhà nộp lệ mãi lộ.`},
 (c,d,o)=>{const n=npc(c,d,o);const f=FZ(o);const v=m(4);const dan=G.alive().filter(p=>G.inClan(p)&&!p.away&&p.g==='nam'&&G.age(p)>=18&&G.age(p)<=50).sort((a,b)=>(b.vo||0)-(a.vo||0))[0];const L=[
  {l:`Nộp lệ cho yên (${FM(v)})`,c:()=>co(v),f:cc=>'Chúng nhận tiền, không đụng tới nhà mình.'+fzRel(f,4)+fzPow(f,1)+fx(cc,{money:-v,fame:-2})},
  {l:'Cho người chạy báo quan',r:[{_g:1,tri:0.5,eq:0.4},50],y:cc=>{o.chan=1;return 'Quân tuần kịp tới, bọn cướp tan một góc.'+fzPow(f,-3)+fzRel(f,-12)+fx(cc,{fame:6})},n:cc=>'Tin báo tới chậm, bọn cướp biết nhà mình báo quan.'+fzRel(f,-15)+fx(cc,{money:-Math.min(G.money(),m(5)),tam:-6})},
  {l:'Giấu của, khóa cổng',r:[{_g:1,tri:0.4,eq:0.3},55],y:cc=>'Bọn cướp gõ cổng một hồi rồi bỏ đi.'+fx(cc,{tam:-1}),n:cc=>'Chúng phá cổng, vơ được ít đồ.'+fx(cc,{money:-Math.min(G.money(),m(3)),tam:-5})}];
  if(dan)L.splice(1,0,{l:`${dan.given} cùng trai tráng trong xóm giữ đầu đường`,ax:{gan:2},r:[{_g:1,vo:0.9,suc:0.3},Math.max(25,60-Math.round((f?f.pow:40)/3))],y:cc=>{o.chan=1;return `${esc(dan.given)} dẫn người chặn đầu đường, bọn cướp phải vòng lối khác.`+fzPow(f,-2)+fzRel(f,-10)+fx(dan,{fame:10,vo:1})+fx(cc,{cfame:4})},n:cc=>`Bọn cướp đông hơn, ${esc(dan.given)} bị thương.`+fzRel(f,-8)+fx(dan,{suc:-R(10,25),tam:-6})});return L}),
/* ---------- đệ tử phái ---------- */
ev('wlo_phai','Đệ tử môn phái đi ngang',(c,d,o)=>{const n=npc(c,d,o);const f=FZ(o);return `Mấy đệ tử ${f?esc(f.n):'một môn phái'} ${esc(o.viec||'đi việc phái')}, nghỉ chân ở khu nhà mình. Người dẫn đầu là ${ten(n)}, tay cầm kiếm, nói năng khá lễ độ.`},
 (c,d,o)=>{const n=npc(c,d,o);const f=FZ(o);const tre=G.alive().filter(p=>G.inClan(p)&&!p.away&&G.age(p)>=14&&G.age(p)<=30&&!p.seat).sort((a,b)=>(b.vo||0)-(a.vo||0))[0];const v=m(3);const L=[
  {l:'Mời cơm, hỏi chuyện giang hồ',gia:1,f:cc=>`${ten(n)} cảm ơn, nói sẽ kể lại với sư môn.`+fzRel(f,5)+fx(cc,Object.assign({money:-m(1)},rel(n,10,'mời cơm')))},
  {l:'Giữ khoảng cách, tránh dây vào chuyện giang hồ',f:cc=>'Đệ tử phái nghỉ một đêm rồi đi.'}];
  if(tre){L.splice(1,0,{l:`Để ${tre.given} xin thử vài đường`,r:[{_g:1,vo:1},40],y:cc=>`${esc(tre.given)} đỡ được ba chiêu, ${ten(n)} gật gù khen.`+fzRel(f,6)+fx(tre,Object.assign({vo:1,fame:4},rel(n,8,'thử võ'))),n:cc=>`${esc(tre.given)} ngã sấp sau một chiêu, cả xóm cười.`+fx(tre,{tam:-4,vo:1})});
    L.splice(2,0,{l:`Biếu lộ phí, nhờ chỉ điểm cho ${tre.given} vài ngày (${FM(v)})`,c:()=>co(v),f:cc=>`${ten(n)} ở lại ba ngày chỉ dạy.`+fzRel(f,4)+fx(tre,{vo:2})+fx(cc,Object.assign({money:-v},rel(n,6,'nhờ chỉ điểm')))})}return L}),
/* ---------- tào vận ---------- */
ev('wlo_tao','Đoàn tào vận ghé bến',(c,d,o)=>{const n=npc(c,d,o);return `Đoàn tào vận chở ${o.thoc.toLocaleString('vi-VN')} thạch lương từ ${tenP(o.tu)} về kinh ghé lại khu nhà mình. Quan áp tải là ${ten(n)}.${o.mat?' Đoàn vừa bị cướp mất khoảng '+o.mat.toLocaleString('vi-VN')+' thạch ở chặng trước.':''} Đoàn cần thêm phu kéo và người canh.`},
 (c,d,o)=>{const n=npc(c,d,o);const L=[
  {l:'Nhận chở thuê một chặng',f:cc=>'Phu trong nhà đi kéo thuyền nửa tháng, về có tiền công.'+fx(cc,Object.assign({money:m(2),tam:-1},rel(n,5,'chở thuê')))},
  {l:'Góp người canh đêm cho đoàn',r:[{_g:1,vo:0.6,eq:0.3},55],y:cc=>{o.canh=1;return 'Đoàn đi tiếp không mất hạt nào ở khúc sông này. Quan áp tải ghi tên nhà mình.'+fx(cc,Object.assign({fame:5},rel(n,10,'canh đoàn tào vận')))},n:cc=>'Đêm có kẻ lẻn khoét bao, người nhà bị quan áp tải trách.'+fx(cc,Object.assign({tam:-3},rel(n,-5,'để mất lương')))},
  {l:'Lén mua lại thóc trong đoàn với giá rẻ',h:1,ax:{tiet:-2},r:[{_g:1,muu:0.8},50],y:cc=>{const th=Math.min(o.thoc,R(300,800));o.thoc-=th;return 'Thóc công vào kho nhà mình với giá một nửa.'+tra('Lương đoàn tào vận (thạch)',-th)+fx(cc,Object.assign({money:m(4),liem:-4},rel(n,4,'chia chác')))},n:cc=>'Ngự sử đi theo đoàn bắt được, nhà mình phải nộp phạt.'+fx(cc,{money:-Math.min(G.money(),m(8)),fame:-10})},
  {l:'Đứng xem rồi thôi',f:cc=>'Đoàn thuyền đi tiếp về kinh.'}];return L}),
/* ---------- người nhà theo đạo quân ---------- */
{id:'wq_xuat_quan',t:'Theo đạo quân xuất trận',k:'Chiến sự',fixed:1,tags:{},c:(c,d)=>!!DAO(d),
 x:(c,d)=>{const a=DAO(d);const la=a.tcid===c.id;return la?`Triều đình giao ${N(c)} làm chủ tướng, đem ${a.quan.toLocaleString('vi-VN')} quân từ ${tenP(a.tu)} đánh ${tenP(a.muc)} của ${tenN(a.thu)}. Đường đi mất chừng ${a.dg.thang} tháng, quân mang ${Math.round(a.luong)} tháng lương.`:`Đạo quân ${a.quan.toLocaleString('vi-VN')} người do ${esc(a.tuong)} làm chủ tướng xuất từ ${tenP(a.tu)} đánh ${tenP(a.muc)} của ${tenN(a.thu)}. ${N(c)} có tên trong quân, tới lượt nhận việc.`},
 o:(c,d)=>{const a=DAO(d);const me=(a.nha||[]).find(x=>x.id===c.id)||{id:c.id};if(!a.nha.includes(me))a.nha.push(me);
  if(a.tcid===c.id)return [
   {l:'Hành quân gấp, đánh trước khi địch kịp đắp lũy',f:cc=>{me.vai='tuong';a.nhanh=1.3;return 'Quân đi gấp, người ngựa mệt nhưng nhanh hơn một phần ba.'+tra('Tốc độ đạo quân (%)',30)}},
   {l:'Đi chắc, dò đường kỹ, giữ sức cho trận lớn',f:cc=>{me.vai='tuong';a.dcMod=(a.dcMod||0)+0.12;return 'Quân đi chậm mà chắc, dò rõ từng đồn địch.'+tra('Sức quân khi dã chiến (%)',12)}},
   {l:'Xin thêm lương thảo trước khi lên đường',f:cc=>{me.vai='tuong';a.luong+=2;return 'Binh bộ cấp thêm lương.'+tra('Lương đạo quân (tháng)',2)+fx(cc,{fame:-2})}}];
  return [
   {l:'Xin đi tiên phong',ax:{gan:2},f:cc=>{me.vai='tien';return 'Được giao đi trước dò đường, đụng trận là người đầu tiên. Công to, rủi ro cũng lớn.'+fx(cc,{tam:2})}},
   {l:'Nhận việc lo lương thảo',f:cc=>{me.vai='luong';a.luong+=0.5;return 'Sổ lương qua tay mình, đạo quân bớt hao.'+tra('Lương đạo quân (tháng)',0.5)}},
   {l:'Xin đi hậu quân',f:cc=>{me.vai='hau';return 'Đi sau đại quân, ít nguy mà cũng ít công.'+fx(cc,{tam:-1})}},
   {l:'Theo hàng ngũ, nghe lệnh chủ tướng',f:cc=>{me.vai=null;return 'Theo quân như mọi người.'}}]}},
/* ---------- giặc biên giới cướp phá ---------- */
{id:'wq_cuop_bien',t:'Giặc biên giới tràn sang',k:'Chiến sự',fixed:1,tags:{},c:(c,d)=>!!DAO(d),
 x:(c,d)=>{const a=DAO(d);return `Quân ${tenN(a.nat)}, chừng ${a.quan.toLocaleString('vi-VN')} người do ${esc(a.tuong)} cầm, tràn qua biên cướp phá khu nhà mình, lấy đi khoảng ${(d.lay||0).toLocaleString('vi-VN')} thạch lương trong kho, đốt nhiều nhà.`},
 o:(c,d)=>{const a=DAO(d);const v=m(5);const tt=G.alive().filter(p=>G.inClan(p)&&!p.away&&p.g==='nam'&&G.age(p)>=18&&G.age(p)<=50).sort((x,y)=>(y.vo||0)-(x.vo||0))[0];const L=[
  {l:`Góp lương cứu dân bị cướp (${FM(v)})`,c:()=>co(v),f:cc=>{const k=KHU(a.muc);const th=Math.round(v/6);if(k){k.kho+=th;k.long=Math.min(100,(k.long||50)+2)}return 'Nhà mình mở kho phát cháo ba ngày.'+tra('Kho lương khu (thạch)',th)+tra('Lòng dân khu',2)+fx(cc,{money:-v,fame:10,cfame:5})}},
  {l:'Đưa cả nhà lánh lên núi tới khi giặc rút',f:cc=>'Về tới nhà thấy cửa vỡ, đồ mất ít nhiều.'+fx(cc,{money:-Math.min(G.money(),m(2)),tam:-4})},
  {l:'Đóng cửa cố thủ',r:[{_g:1,tri:0.4,vo:0.4},50],y:cc=>'Giặc không phá được cổng nhà mình.'+fx(cc,{tam:-2}),n:cc=>'Giặc phá cổng, cướp của.'+fx(cc,{money:-Math.min(G.money(),m(6)),tam:-8})}];
  if(tt)L.splice(1,0,{l:`${tt.given} dẫn trai tráng đuổi đánh toán giặc đi sau`,ax:{gan:2},r:[{_g:1,vo:0.9,suc:0.3},45],y:cc=>{const n=Math.round(a.quan*0.03);a.quan=Math.max(0,a.quan-n);return `${esc(tt.given)} chặn toán đi sau, giành lại một phần lương.`+tra('Quân giặc hao',-n)+fx(tt,{fame:12,merit:15,vo:1})+fx(cc,{cfame:5})},n:cc=>`${esc(tt.given)} trúng tên, được khiêng về.`+fx(tt,{suc:-R(15,30),tam:-6})});return L}}
];});
