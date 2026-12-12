/* Bách Niên Thế Gia · 7.0.0-d.1.5.74 · ĐÀO SÂU PHẦN ĐÃ CÓ (đợt 2 của danh sách việc còn lại, chủ dự án 30/11 "làm đi").
   (1) Sắc phong mệnh phụ cho vợ quan theo phẩm của chồng; có thể xin nhường phần phong cho mẹ chồng.
   (2) Đời lính đợt 3 và 4 (đề xuất 28/11): đời võ tướng khi ở nhà ở kinh, thương tật, lòng quân, công cao bị nghi, con của đồng đội cũ tìm tới. Mỗi chuyện đều có hộp và có cách đối phó.
   (3) Làng, trấn, thành: những chuyện hay gặp có cách xử riêng theo nơi ở.
   (4) Quan thạo việc (thông thạo từ 70) có cách xử riêng ở những việc quan hay gặp. */
window.EVF.push(G=>{
const {R,pick,chance,fx,esc}=G;
const S=()=>G.S();const m=v=>G.mm(v);const FM=v=>G.fmtMoney(v);const N=c=>esc(c.given);
const NPC=d=>d&&d.npc?G.tie.get(d.npc):null;const nm=n=>esc(n.n);
const tra=(ten,v)=>`<span class="fx"><span class="${v>=0?'up':'down'}">${ten} ${v>=0?'+':'−'}${Math.abs(v)}</span></span>`;
const pay=(l,v,them)=>Object.assign({l:`${l} (${FM(m(v))})`,c:()=>G.money()>=m(v)},them);
/* ---------- (1) mệnh phụ ---------- */
const HIEU=['Nhụ nhân','An nhân','Nghi nhân','Cung nhân','Thục nhân','Phu nhân','Nhất phẩm phu nhân'];
window.BN_MENH={ten:HIEU};
const phong=(p,r)=>{p.flags.menh=r;p.flags.menhTen=HIEU[r];
 /* d.1.5.112 (chủ dự án 12/12 chọn "bỏ nghề thuê khi được phong"; save họ Quách: An nhân vẫn đi đỡ đẻ thuê): nghề y, dạy học, dệt thêu vẫn giữ */
 if((window.BN_MP_THUE||[]).includes(p.job)){const o=G.jobName(p);G.setJob(p,'noi');G.log(`${G.nameOf(p)} được phong ${HIEU[r]}, thôi nghề ${String(o).toLowerCase()}, ở nhà giữ thể diện.`,'gd')}};
/* ---------- (2) quân ngũ ---------- */
const qtam=c=>c.flags.qtam==null?50:c.flags.qtam;
const doiQT=(c,v)=>{c.flags.qtam=Math.max(0,Math.min(100,qtam(c)+v));return tra('Lòng quân',v)};
const chuyenLQ=[
 {x:c=>`Lương tháng này của đội ${N(c)} về trễ hơn hai mươi ngày. Đêm đến, trong trại có tiếng bàn tán, có người đã gói tay nải.`,
  a:{l:'Ứng tiền nhà phát tạm cho lính',v:30,y:16,t:'Lính nhận tiền, nhìn chủ tướng bằng con mắt khác.'},b:{l:'Dâng văn thư thúc lương lên trên',t:'Lương về, tên mình bị ghi là người hay kêu ca.',y:8,n:-8},c:{l:'Hạ lệnh cấm bàn tán, phạt kẻ cầm đầu',t:'Trại im, nhưng là cái im của người nén giận.',n:-12}},
 {x:c=>`Hai đội dưới quyền ${N(c)} đánh nhau vì chuyện chia phần thưởng. Bên nào cũng cho mình thiệt.`,
  a:{l:'Lấy phần của mình bù cho bên thiệt',v:15,y:14,t:'Chủ tướng chịu thiệt, hai đội đều ngượng mà thôi.'},b:{l:'Mở sổ công, xét lại trước mặt cả hai đội',t:'Sổ sách rành rành, bên đuối lý cũng phải cúi đầu.',y:11,n:-9},c:{l:'Đánh trượng người gây chuyện ở cả hai bên',t:'Công bằng theo quân luật, chẳng ai thương thêm.',n:-6}},
 {x:c=>`Tết sắp đến mà đội của ${N(c)} phải ở lại giữ đồn. Lính trẻ ngồi quay mặt về phía quê.`,
  a:{l:'Mổ heo, bày cỗ ăn Tết ngay trong trại',v:18,y:13,t:'Đêm giao thừa cả đồn quây quanh bếp lửa, có người khóc rồi lại cười.'},b:{l:'Thức canh thay cho lính gác đêm giao thừa',t:'Sáng mồng một, lính thấy chủ tướng còn đứng ở chòi canh.',y:9,n:-5},c:{l:'Giữ nếp trại như ngày thường',t:'Tết qua như chưa từng có.',n:-9}}];
const TAT={chan:'khập khiễng một chân',tay:'tay cầm đao không còn chặt như trước',nguc:'vết thương sâu ở ngực, trái gió là đau'};
const chiu=(c,k,nhe)=>{c.flags.tat=k;c.flags.tatNang=!nhe;return fx(c,nhe?{vo:-2,hpMax:-2}:{vo:-5,hpMax:-5})};
/* người đứng ra nghi: quan đang giữ ghế thật nếu có */
function keNghi(c,d){const n=G.tie.ensure(c,{key:'ngu_su_nghi_'+c.id,g:'nam',vai:['quan'],nghe:'ngự sử trong triều',age:R(34,58),main:'tri',tier:5,rel:R(-14,-4),why:'dâng sớ nghi võ tướng công cao'});d.npc=n.id;return n}
/* ---------- sự kiện ---------- */
const E=o=>Object.assign({tags:{},fixed:1},o);
return [
E({id:'mp_sac_phong',t:'Sắc phong mệnh phụ',k:'Ân điển',
 x:(c,d)=>{const h=G.P(d.chong);return `Sứ giả mang sắc đến: chiếu theo phẩm của ${h?esc(G.nameOf(h)):'chồng'}, ${N(c)} được phong <b>${HIEU[d.r]}</b>. Từ nay đi lại, cưới hỏi, tang tế đều được xưng tước vị ấy.`},
 o:(c,d)=>{const h=G.P(d.chong);const me=h?(h.parents||[]).map(i=>G.P(i)).find(p=>p&&p.g==='nữ'&&p.dead==null&&!p.left&&(p.flags.menh==null||p.flags.menh<d.r)&&p.id!==c.id):null;
  const L=[{l:'Mặc triều phục bái nhận, treo biển trước cổng',f:cc=>{phong(cc,d.r);return `Từ hôm ấy người trong vùng gọi ${N(cc)} là ${HIEU[d.r]}.`+tra('Danh vọng của '+N(cc),4+2*d.r)+fx(cc,{fame:4+2*d.r,cfame:1+Math.ceil(d.r/2),tam:10})}}];
  if(me)L.push({l:`Cùng chồng dâng sớ xin nhường phần phong cho mẹ chồng là ${esc(me.given)}`,ax:{rong:3},f:cc=>{phong(me,d.r);me.fame=(me.fame||0)+4+2*d.r;G.addStat(me,'tam',15);if(h)h.fame=(h.fame||0)+3+d.r;return `Triều đình chuẩn tấu. ${N(me)} được phong ${HIEU[d.r]}; người ta khen nàng dâu hiếu, con trai có đạo.`+tra('Danh vọng của '+N(me),4+2*d.r)+(h?tra('Danh vọng của '+N(h),3+d.r):'')+fx(cc,{cfame:2+Math.ceil(d.r/2),eq:2,tam:3})}});
  return L}}),

E({id:'dt4_long_quan',t:'Chuyện trong đội',k:'Quân ngũ',
 x:(c,d)=>{if(d.i==null)d.i=R(0,chuyenLQ.length-1);const q=qtam(c);return chuyenLQ[d.i].x(c)+` Lòng quân lúc này ${q>=70?'đang vững':q>=45?'ở mức thường':q>=25?'đang lung lay':'sắp rã'}.`},
 o:(c,d)=>{const Q=chuyenLQ[d.i||0];return [
  pay(Q.a.l,Q.a.v,{ax:{rong:2},f:cc=>Q.a.t+doiQT(cc,Q.a.y)+fx(cc,{money:-m(Q.a.v),tam:2})}),
  {l:Q.b.l,r:[{tri:0.7,eq:0.8,khau:0.4},52],y:cc=>Q.b.t+doiQT(cc,Q.b.y)+fx(cc,{eq:1}),n:cc=>'Lời nói không tới tai người cần nghe, lính nhìn nhau thở dài.'+doiQT(cc,Q.b.n)+fx(cc,{tam:-4})},
  {l:Q.c.l,f:cc=>Q.c.t+doiQT(cc,Q.c.n)+fx(cc,{m:2})}]}}),

E({id:'dt4_thuong',t:'Vết thương sau trận',k:'Quân ngũ',
 x:(c,d)=>{if(!d.k)d.k=pick(Object.keys(TAT));return `Sau trận vừa rồi, vết thương của ${N(c)} không lành như mọi lần. Quân y nói thẳng: chữa không khéo thì về sau ${TAT[d.k]}.`},
 o:(c,d)=>[
  pay('Mời danh y về tận trại chữa cho dứt',60,{r:[{suc:0.6,duyen:0.6},48],y:cc=>'Chữa ròng rã mấy tháng, vết thương liền hẳn.'+fx(cc,{money:-m(60),suc:6,tam:4}),n:cc=>'Giữ được tay chân, nhưng không còn như trước.'+fx(cc,{money:-m(60)})+chiu(cc,d.k,true)}),
  {l:'Xin nằm hậu doanh tĩnh dưỡng theo quân y',r:[{suc:0.8,duyen:0.4},68],y:cc=>{cc.flags.nghiTran=S().t+12;return 'Nghỉ gần một năm, thân thể hồi lại được. Trong thời gian ấy không ra trận.'+fx(cc,{suc:8,m:-2})},n:cc=>{cc.flags.nghiTran=S().t+8;return 'Nghỉ ngơi đủ mà gân cốt vẫn để lại tật.'+fx(cc,{suc:4})+chiu(cc,d.k,false)}},
  {l:'Giấu thương tích, tiếp tục cầm quân',ax:{gan:3},f:cc=>{cc.flags.giauTat={k:d.k,t:S().t+R(14,30)};return 'Quấn chặt vết thương, không để ai biết.'+fx(cc,{m:3,fame:2,tam:-3})}}]}),

E({id:'dt4_tai_phat',t:'Thương cũ tái phát',k:'Quân ngũ',
 x:(c,d)=>`Giữa buổi duyệt binh, vết thương ${N(c)} giấu bấy lâu vỡ ra. Cả hàng quân nhìn thấy chủ tướng khuỵu xuống: ${TAT[d.k]||'vết thương cũ hành hạ'}.`,
 o:(c,d)=>[
  {l:'Nói thật với thượng quan, xin chữa',r:[{eq:1,khau:0.6},55],y:cc=>'Thượng quan nể chí khí, cho nghỉ chữa mà vẫn giữ chức.'+chiu(cc,d.k,true)+fx(cc,{tam:2}),n:cc=>{cc.flags.noPromoUntil=Math.max(cc.flags.noPromoUntil||0,S().t+24);return 'Bị trách giấu bệnh làm hại việc quân, hai năm tới không được xét thăng.'+chiu(cc,d.k,false)+fx(cc,{fame:-4,tam:-6})}},
  {l:'Gắng gượng đứng dậy, duyệt cho xong',f:cc=>'Đứng được tới cuối buổi, rồi nằm liệt cả tháng.'+chiu(cc,d.k,false)+doiQT(cc,8)+fx(cc,{suc:-12,fame:4})}]}),

E({id:'dt4_cong_cao',t:'Công cao bị nghi',k:'Triều đình',
 x:(c,d)=>{const n=keNghi(c,d);return `${nm(n)}, ${esc(n.nghe)}, dâng sớ nói ${N(c)} công lớn, quân dưới trướng chỉ biết chủ tướng mà không biết triều đình. Vua chưa phê, cũng chưa bác.`},
 o:(c,d)=>{const n=NPC(d);const L=[
  {l:'Dâng biểu tỏ lòng, kể rõ từng việc đã làm',r:[{tri:0.9,eq:0.8,khau:0.4},58],y:cc=>{if(n)G.tie.rel(n,-4,'sớ nghi bị bác');return 'Biểu văn thành khẩn, vua phê hai chữ "đã rõ".'+fx(cc,{fame:5,tam:6,tri:1})},n:cc=>{cc.flags.noPromoUntil=Math.max(cc.flags.noPromoUntil||0,S().t+36);return 'Vua im lặng. Ba năm tới không được xét thăng.'+fx(cc,{fame:-6,tam:-8})}},
  {l:'Tự xin trả bớt binh quyền, giải tán thân binh',ax:{tv:-2},f:cc=>{cc.flags.nghiYen=S().t+240;cc.flags.noPromoUntil=Math.max(cc.flags.noPromoUntil||0,S().t+24);if(n)G.tie.rel(n,12,'thấy người biết lui');return 'Người biết lui thì không ai còn cớ nói. Hai năm tới không xin thăng.'+doiQT(cc,-10)+fx(cc,{fame:4,tam:-4,eq:2})}},
  pay('Lễ vật đi các cửa, nhờ người nói đỡ',80,{r:[{muu:0.8,khau:0.8},55],y:cc=>'Có người nói một câu đúng lúc, sớ nghi chìm xuống.'+fx(cc,{money:-m(80),liem:-4,tam:3}),n:cc=>{cc.flags.noPromoUntil=Math.max(cc.flags.noPromoUntil||0,S().t+48);return 'Việc đưa lễ bị lộ, tội thêm một bậc.'+fx(cc,{money:-m(80),fame:-12,liem:-6,tam:-10})}}),
  {l:'Không biện bạch, cứ làm phận mình',r:[{duyen:1},55],y:cc=>'Ít lâu sau biên giới có việc, vua lại cần đến người, chuyện nghi ngờ không ai nhắc nữa.'+fx(cc,{tam:2}),n:cc=>{const co=cc.lv>3;if(co)cc.lv-=1;cc.flags.noPromoUntil=Math.max(cc.flags.noPromoUntil||0,S().t+36);return `Chiếu xuống: ${co?'giáng một cấp':'đoạt thưởng'}, để răn kẻ cậy công.`+fx(cc,{fame:-10,tam:-12})}}];
  return L}}),

E({id:'dt4_con_dong_doi',t:'Con của đồng đội cũ',k:'Người quen',
 x:(c,d)=>{const o=d.cu?G.tie.get(d.cu):null;if(!o)return 'Có người trẻ tìm đến, nói cha mình từng ở cùng doanh.';const ho=String(o.n).split(' ')[0];const g=d.g||(d.g=chance(0.8)?'nam':'nữ');const n=G.tie.ensure(c,{key:'con_dd_'+o.id+'_'+c.id,name:ho+' '+pick(g==='nam'?['Dũng','Kiên','Nghĩa','Trung','Thành','Hậu','Quyết','Bảo']:['Cúc','Mai','Liễu','Thu','Hạnh','Ngân']),g,vai:['quen'],nghe:`con của ${o.n}`,age:R(16,21),main:'vo',tier:1,rel:12,why:'cha là đồng đội cũ'});d.npc=n.id;return `${nm(n)}, ${G.np.age(n)} tuổi, tìm đến, đưa ra mảnh thẻ tre cũ: đó là con của ${esc(o.n)}, người từng nằm cùng lều với ${N(c)}. Nhà nay sa sút, cha dặn có bề gì thì tìm người bạn trong doanh năm ấy.`},
 o:(c,d)=>{const n=NPC(d),o=d.cu?G.tie.get(d.cu):null;if(!n)return [{l:'Cho qua',f:()=>''}];const qh=v=>{G.tie.rel(n,v,'con đồng đội cũ');if(o)G.tie.rel(o,Math.round(v/2),'đối đãi với con mình');return {qh:[n.n,v]}};return [
  {l:'Dạy võ, giữ lại bên mình như con cháu',ax:{rong:3},f:cc=>`${nm(n)} quỳ lạy. Từ đó sớm tối theo học.`+fx(cc,Object.assign({vo:1,tam:7,cfame:2},qh(30)))},
  pay('Giúp một khoản lập nghiệp',20,{ax:{rong:2},f:cc=>`${nm(n)} nhận bạc, hứa không làm cha mất mặt.`+fx(cc,Object.assign({money:-m(20),tam:5,fame:3},qh(18)))}),
  {l:'Viết thư giới thiệu cho một chủ cũ',r:[{fame:0.6,khau:0.6},45],y:cc=>`Chủ cũ nhận người. ${nm(n)} có chỗ đứng.`+fx(cc,Object.assign({tam:3},qh(12))),n:cc=>'Thư đi mà không có hồi âm.'+fx(cc,Object.assign({tam:-2},qh(2)))},
  {l:'Nói thẳng là giờ không giúp được',f:cc=>`${nm(n)} cúi đầu cảm ơn rồi đi.`+fx(cc,Object.assign({tam:-5,fame:-2},qh(-14)))}]}}),

E({id:'dt3_o_kinh',t:'Đời võ tướng ở kinh',k:'Đời thường', /* người đã về ở nhà không nhận chuyện nhãn quân ngũ */
 x:(c,d)=>{const n=G.tie.ensure(c,{key:'dong_lieu_vo_o_kinh_'+c.id,vai:['quen'],g:'nam',nghe:'võ quan cùng ở kinh',age:R(30,55),main:'vo',tier:4,rel:R(4,16),why:'cùng ở kinh lúc yên giặc'});d.npc=n.id;return `Biên cương yên, ${N(c)} ở nhà được ban tại kinh. Ngày dài hơn ngày ở trại. ${nm(n)}, ${esc(n.nghe)}, sang chơi, hỏi định tiêu quãng ngày rảnh này ra sao.`},
 o:(c,d)=>{const n=NPC(d);const L=[
  pay('Cùng dự các tiệc võ quan, giữ đường dây',20,{f:cc=>{if(n)G.tie.rel(n,16,'thường dự tiệc cùng nhau');return 'Rượu qua rượu lại, tên mình được nhắc ở những nơi cần nhắc.'+fx(cc,{money:-m(20),fame:6,eq:1,tam:3,qh:[n?n.n:'đồng liêu',16]})}}),
  {l:'Mở sân tập, dạy con cháu trong nhà',c:()=>G.alive().some(p=>G.inClan(p)&&p.id!==c.id&&G.age(p)>=7&&G.age(p)<=18),f:cc=>{const L2=G.alive().filter(p=>G.inClan(p)&&p.id!==cc.id&&G.age(p)>=7&&G.age(p)<=18);L2.forEach(p=>{G.addStat(p,'vo',R(2,4));G.addStat(p,'tam',3)});return `Sáng sáng trong sân có tiếng hô. ${L2.map(p=>esc(p.given)).join(', ')} học được thế đứng, đường đao.`+tra('Võ lực của '+L2.map(p=>esc(p.given)).join(', '),3)+fx(cc,{tam:8,eq:1})}},
  {l:'Đọc binh thư, ghi lại chuyện trận mạc',f:cc=>'Những trận đã qua đem ra ngẫm lại, thấy nhiều chỗ ngày ấy chưa nghĩ tới.'+fx(cc,{tri:R(2,3),tam:2})},
  {l:'Đóng cửa dưỡng thân',f:cc=>'Ăn ngủ đúng giờ, vết thương cũ dịu hẳn.'+fx(cc,{suc:R(6,10),tam:5})}];return L}}),

E({id:'noi_xom_gop',t:'Xóm giềng đỡ một tay',k:'Hàng xóm',
 x:(c,d)=>{const n=G.tie.ensure(c,{key:'xom_dau_ngo_'+c.id,vai:['lang_gieng'],nghe:'người hàng xóm sát vách',age:R(35,65),main:'eq',tier:1,rel:R(12,30),why:'ở sát vách'});d.npc=n.id;return `Thấy nhà ${N(c)} dạo này ${d.vi==='om'?'có người ốm, trong ngoài bề bộn':'túng thiếu'}, ${nm(n)}, ${esc(n.nghe)}, bàn với mấy nhà trong làng góp gạo, góp công đỡ cho một tay.`},
 o:(c,d)=>{const n=NPC(d);const qh=v=>{if(n)G.tie.rel(n,v,'xóm giềng đỡ nhau');return n?{qh:[n.n,v]}:{}};return [
  {l:'Nhận, ghi nhớ ơn này',f:cc=>(d.vi==='om'?(()=>{const om=G.alive().find(p=>G.inClan(p)&&p.ill);if(om){G.addStat(om,'suc',8);return `Người thì sắc thuốc, người thì trông trẻ. ${N(om)} đỡ hẳn.`+tra('Sức khỏe của '+N(om),8)}return 'Người thì sắc thuốc, người thì trông trẻ.'})()+fx(cc,Object.assign({tam:8},qh(10))):'Gạo, củi, mớ rau, mỗi nhà một ít mà đủ qua cơn ngặt.'+fx(cc,Object.assign({money:m(6),tam:8},qh(10))))},
  {l:'Nhận, và hẹn lúc khá sẽ đáp lại',f:cc=>{return 'Lời hẹn khiến hai bên càng thân.'+fx(cc,Object.assign({money:d.vi==='om'?0:m(4),tam:6,cfame:1},qh(n?Math.max(16,40-(n.rel||0)):16)))}},
  {l:'Cảm ơn, xin tự lo lấy',ax:{dl:2},f:cc=>'Người ta không nài, chỉ dặn có gì cứ gọi.'+fx(cc,Object.assign({fame:1,tam:-1},qh(-3)))}]}})
];
});
/* ---------- khi nào chuyện xảy ra ---------- */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const {R,chance,alive,inClan,P,head,enqueue,age}=X;
X.yearly.push(function(){const s=X.S;if(!s||s.over||!head())return;const G=X.EC.G;
  const dangCho=(id,cid)=>s.queue.some(q=>q.ev===id&&q.cid===cid);
  const goi=(c,id,data)=>{if(!dangCho(id,c.id))enqueue('ev',c.id,{ev:id,data:data||{}})};
  const song=alive().filter(inClan);
  /* mệnh phụ: vợ chính của quan văn, quan võ từ Bách hộ */
  song.forEach(h=>{if(h.g!=='nam'||(h.job!=='quan'&&h.job!=='quan_ngu'))return;
    const r=h.job==='quan'?[0,0,0,1,2,3,4,5,6][Math.min(8,h.lv||0)]:[-1,-1,-1,1,2,4,5,6][Math.min(7,h.lv||0)];if(r==null||r<0)return;
    const w=h.spouse?P(h.spouse):null;if(!w||w.dead!=null||!inClan(w)||w.g!=='nữ'||w.spouse!==h.id||age(w)<16)return;
    if(w.flags.menh!=null&&w.flags.menh>=r)return;if((w.flags.menhHoi||0)>s.t||!chance(0.7))return;w.flags.menhHoi=s.t+36;goi(w,'mp_sac_phong',{r,chong:h.id})});
  song.forEach(c=>{if(age(c)<16)return;const f=c.flags;
    /* đồng đội cũ được nhớ cả sau khi rời quân */
    if(f.doi&&f.doi.dd){const L=f.ddCu=f.ddCu||[];f.doi.dd.forEach(id=>{if(!L.some(z=>z.id===id))L.push({id,t:s.t})});if(L.length>8)L.splice(0,L.length-8)}
    if(f.ddCu&&age(c)>=34&&(f.conDD||0)<=s.t&&chance(0.05)){const cu=f.ddCu.find(z=>{const n=G.tie.get(z.id);return n&&s.t-z.t>=144&&(n.rel||0)>=15&&!z.xong});if(cu){cu.xong=1;f.conDD=s.t+96;goi(c,'dt4_con_dong_doi',{cu:cu.id});return}}
    if(c.job!=='quan_ngu')return;const trai=!!c.away&&c.away.type==='army';
    if(f.giauTat&&s.t>=f.giauTat.t){const k=f.giauTat.k;delete f.giauTat;goi(c,'dt4_tai_phat',{k});return}
    if(trai&&!f.tat&&!f.giauTat&&(s.war||(f.thuongDot||0)>s.t-24)&&c.suc<70&&(f.thuongHoi||0)<=s.t&&chance(0.16)){f.thuongHoi=s.t+96;goi(c,'dt4_thuong',{});return}
    if(trai&&(c.lv||0)>=3&&(f.lqHoi||0)<=s.t&&chance(0.22)){f.lqHoi=s.t+36;goi(c,'dt4_long_quan',{});return}
    const nghi=((s.dyn&&s.dyn.k&&s.dyn.k.nghi)||50);
    if(!s.war&&(c.lv||0)>=5&&(c.merit||0)>=500&&(f.nghiYen||0)<=s.t&&(f.nghiHoi||0)<=s.t&&nghi>=45&&chance(0.03+(nghi-45)/500)){f.nghiHoi=s.t+96;goi(c,'dt4_cong_cao',{});return}
    if(!s.war&&f.oNha&&!c.away&&f.nhaKinh&&(f.okHoi||0)<=s.t&&chance(0.25)){f.okHoi=s.t+48;goi(c,'dt3_o_kinh',{})}});
  /* làng: xóm giềng đỡ khi nhà gặp khó */
  if(s.loc&&s.loc.t===0&&(s.noiXom||0)<=s.t&&X.EC.tierIdx()<=2){ /* d.1.5.78: xóm đỡ nhà chưa khá giả */const om=song.some(p=>p.ill&&p.hh===X.EC.mainHH());const tung=s.money<X.mm(4);
    if((om||tung)&&chance(0.2)){s.noiXom=s.t+60;const h=head();goi(h,'noi_xom_gop',{vi:om?'om':'tui'})}}
});
});
/* ---------- (3) lựa chọn theo nơi ở, (4) quan thạo việc ---------- */
window.EVPATCH=window.EVPATCH||[];
window.EVPATCH.push(function(E,G){
const {fx,chance,R}=G;const S=()=>G.S();const m=v=>G.mm(v);const FM=v=>G.fmtMoney(v);
const noi=()=>(S().loc&&S().loc.t)||0;
const them=(id,make)=>{const e=E.find(z=>z.id===id);if(!e)return;const o0=e.o;const key='__g1574_'+(e.__n1574=(e.__n1574||0)+1);if(e[key])return;e[key]=1;
  e.o=function(c,d){const arr=(typeof o0==='function'?o0.call(this,c,d):o0)||[];if(arr.length<2)return arr;const moi=make(c,d)||[];return arr.concat(moi)}};
const tai=(t,...L)=>(c,d)=>{const i=noi();const v=L[i];return v?[v(c,d)]:[]};
const traTien=(l,v,x)=>Object.assign({l:`${l} (${FM(m(v))})`,c:()=>G.money()>=m(v)},x);
them('chay_nha',tai('chay',
 ()=>({l:'Gõ mõ gọi trai làng xếp hàng chuyền nước từ ao',r:[{eq:0.8,fame:0.8},40],y:c=>'Cả làng đổ ra, lửa tắt trước khi bén sang gian giữa.'+fx(c,{money:-m(6),tam:4}),n:c=>'Người đến không kịp, cháy mất nửa nhà.'+fx(c,{money:-m(28),tam:-8})}),
 ()=>traTien('Gọi phu phố tới dỡ mái nhà kề chặn lửa',8,{f:c=>'Dỡ kịp một gian, lửa không lan. Chỉ phải đền mái cho hàng xóm.'+fx(c,{money:-m(8)-m(6),fame:2,tam:2})}),
 ()=>({l:'Chạy báo lính cứu hỏa trực trong phường',r:[{khau:0.6,duyen:0.6},45],y:c=>'Lính tới nhanh với vại nước và câu liêm, thiệt hại không đáng kể.'+fx(c,{money:-m(5),tam:3}),n:c=>'Ngõ hẹp, lính vào chậm.'+fx(c,{money:-m(30),tam:-8})})));
them('trom_cuoi_nam',tai('trom',
 ()=>({l:'Xin tuần đinh làng cho đi tuần qua ngõ',r:[{eq:0.8,fame:0.6},42],y:c=>'Mõ canh gõ đều, kẻ gian không dám bén mảng.'+fx(c,{tam:4,fame:1}),n:c=>'Tuần đinh ngủ gục, sáng ra mất thêm bồ thóc.'+fx(c,{money:-m(8),tam:-4})}),
 ()=>traTien('Góp cùng dãy phố thuê phu canh đêm',5,{f:c=>'Cả dãy phố yên qua Tết.'+fx(c,{money:-m(5),tam:3,cfame:1})}),
 ()=>traTien('Biếu lính tuần thành ít tiền để họ để mắt tới ngõ',6,{f:c=>chance(0.75)?'Đèn lính đi qua mỗi canh, ngõ yên.'+fx(c,{money:-m(6),tam:3}):'Nhận tiền xong chẳng thấy bóng ai.'+fx(c,{money:-m(6),tam:-4})})));
them('lw_03',tai('mat',
 ()=>({l:'Nhờ các cụ cao niên dò hỏi trong làng',r:[{eq:1,fame:0.6},48],y:c=>'Làng nhỏ không giấu được lâu, đồ được lặng lẽ trả về trước cổng.'+fx(c,{money:m(12),tam:4,eq:1}),n:c=>'Hỏi khắp làng chỉ được những cái lắc đầu.'+fx(c,{money:-m(15),tam:-3})}),
 ()=>({l:'Đứng canh ở chợ trấn vào ngày phiên, xem ai bán đồ nhà mình',r:[{tri:0.7,muu:0.6},50],y:c=>'Bắt gặp kẻ gian đang mặc cả món đồ.'+fx(c,{money:m(11),fame:3}),n:c=>'Mấy phiên chợ trôi qua, không thấy món nào.'+fx(c,{money:-m(15),tam:-3})}),
 ()=>traTien('Cho người dò khắp các hiệu cầm đồ trong thành',8,{r:[{muu:1,khau:0.4},48],y:c=>'Một chủ hiệu nhận ra món đồ, kẻ cầm có ghi tên.'+fx(c,{money:-m(8)+m(13),tam:5}),n:c=>'Hiệu cầm nhiều như nấm, đồ đã sang tay.'+fx(c,{money:-m(8)-m(15),tam:-4})})));
them('v6_vu_oan',tai('oan',
 ()=>({l:'Xin họp làng ở đình, mời người làm chứng nói trước mặt mọi người',r:[{fame:0.8,eq:0.8,khau:0.4},50],y:c=>'Người ở làng biết nhau từ nhỏ, lời chứng rành rọt, tiếng oan được gỡ.'+fx(c,{fame:5,tam:6}),n:c=>'Trước đình đông người, lời gièm lại càng lan.'+fx(c,{fame:-7,tam:-6})}),
 ()=>({l:'Nhờ người trùm phường đứng ra bảo lãnh',r:[{eq:0.7,fame:0.9},48],y:c=>'Trùm phường nói một lời, người ta thôi ngờ.'+fx(c,{fame:3,tam:4}),n:c=>'Trùm phường ngại vạ lây, tìm cớ vắng nhà.'+fx(c,{fame:-4,tam:-5})}),
 ()=>traTien('Thuê thầy viết đơn kêu lên nha môn',6,{r:[{tri:0.8,khau:0.4},48],y:c=>'Đơn viết chặt chẽ, nha môn tra ra người khác.'+fx(c,{money:-m(6),fame:4,tri:1}),n:c=>'Đơn nằm trong chồng giấy của nha lại.'+fx(c,{money:-m(6),fame:-3,tam:-4})})));
them('lw_30',tai('no',
 ()=>({l:'Mời trưởng họ bên người vay sang phân xử',r:[{eq:1,fame:0.6},45],y:c=>'Trưởng họ giữ thể diện cho cả họ, buộc người vay trả dần.'+fx(c,{money:m(18),fame:2,eq:1}),n:c=>'Trưởng họ bênh người nhà.'+fx(c,{tam:-4})}),
 ()=>({l:'Nhờ trùm hàng ở chợ giữ hàng của người vay lại cấn nợ',r:[{khau:0.8,muu:0.6},50],y:c=>'Giữ được mấy gánh hàng, đủ cấn phần lớn món nợ.'+fx(c,{money:m(16)}),n:c=>'Người ấy kêu bị ức hiếp, mình mang tiếng.'+fx(c,{fame:-4,tam:-3})}),
 ()=>({l:'Thuê người chuyên đòi nợ trong thành',ax:{rong:-3},f:c=>chance(0.65)?'Đám đòi nợ làm ầm ĩ trước cửa, tiền về, tiếng cũng đi theo.'+fx(c,{money:m(20),fame:-5,liem:-3}):'Chúng nuốt luôn tiền đòi được rồi biến mất.'+fx(c,{fame:-5,tam:-6})})));
them('noi_gio',tai('gio',
 ()=>traTien('Mời cả xóm sang ăn giỗ như lệ làng',12,{f:c=>'Mâm trải dài ngoài sân, người trong xóm kẻ rửa bát người nhóm bếp.'+fx(c,{money:-m(12),fame:4,cfame:2,tam:4})}),
 null,
 ()=>traTien('Đặt cỗ ở tửu lâu mang về cho đỡ cực',14,{f:c=>'Cỗ tươm tất, người lo giỗ được nhàn.'+fx(c,{money:-m(14),fame:2,suc:3,tam:5})})));
them('v6_bat_binh',tai('bb',
 ()=>({l:'Hô người cùng làng xúm lại can',r:[{eq:0.8,fame:0.8},40],y:c=>'Một người sợ chứ mười người thì không. Kẻ kia lủi mất.'+fx(c,{fame:5,tam:5,eq:1}),n:c=>'Không ai dám bước ra.'+fx(c,{tam:-5})}),
 null,
 ()=>({l:'Chạy đi gọi lính tuần phố',r:[{khau:0.6,duyen:0.6},45],y:c=>'Lính tới, kẻ gây sự bị giải đi.'+fx(c,{fame:3,tam:4}),n:c=>'Lính nhận tiền của kẻ kia rồi quay lưng.'+fx(c,{tam:-6})})));
them('benh_dich',tai('dich',
 ()=>({l:'Sắc lá thuốc theo bài truyền trong làng',r:[{suc:0.8,duyen:0.5},55],y:c=>'Bài thuốc dân dã mà hợp bệnh, vài tuần thì dậy được.'+fx(c,{suc:-R(8,14),tam:2}),n:c=>'Bệnh kéo dài, người gầy rộc.'+fx(c,{suc:-R(22,34),hpMax:-R(1,3),tam:-6})}),
 null,
 ()=>traTien('Đưa tới y đường lớn trong thành nằm chữa',22,{f:c=>'Y đường đủ thuốc, đủ người trông, bệnh lui nhanh.'+fx(c,{money:-m(22),suc:-R(6,12),hpMax:-R(0,1)})})));
them('v6_hang_gia',(c,d)=>noi()===2?[traTien('Đem tới hiệu cổ vật có tiếng trong thành giám định trước',2,{f:cc=>{const n=d&&d.npc?G.tie.get(d.npc):null;if(n)G.tie.rel(n,-8,'bị đem hàng đi giám định');return 'Thầy giám định soi một lúc rồi lắc đầu: đồ làm giả khéo. Gã bán hàng lẩn mất.'+fx(cc,Object.assign({money:-m(2),tri:1,tam:3},n?{qh:[n.n,-8]}:{}))}})]:[]);
/* sòng bạc nhiều ở thành, ít ở làng */
{const e=E.find(z=>z.id==='ru_co_bac');if(e&&!e.__w1574){e.__w1574=1;const w0=e.w==null?1:e.w;Object.defineProperty(e,'w',{configurable:true,enumerable:true,get(){const t=noi();return w0*(t===2?1.5:t===0?0.7:1)},set(){}})}}
/* ---------- quan thạo việc: thông thạo từ 70 ---------- */
const thao=(id,l,y,n,fy,fn,kho)=>them(id,(c)=>c.job==='quan'&&(c.m||0)>=70?[{l,r:[{tri:0.8,eq:0.5,muu:0.4},kho||38],y:cc=>y+fx(cc,fy),n:cc=>n+fx(cc,fn)}]:[]);
thao('q_thuoc_ha_nhung','Cho người giả dân đi nộp tiền có đánh dấu, bắt tận tay cả mối','Bạc có dấu nằm trong tay áo nha lại cầm đầu. Cả đường dây không chối được.','Có kẻ báo trước, chúng ngừng tay đúng hôm giăng lưới.',{fame:9,liem:3,m:3,tam:5},{tam:-4,m:1});
thao('q_xu_an','Tách từng người ra hỏi riêng, so chỗ khai lệch','Ba lời khai lệch nhau đúng một giờ, sự thật lộ ra từ chỗ lệch ấy.','Đôi bên đã dặn nhau khai khớp, đành xử theo chứng cứ có sẵn.',{fame:9,tri:1,m:3},{tam:-3,m:1});
thao('qa_an_oan','Lật lại hồ sơ cũ, đối ngày giờ trong sổ canh của huyện','Sổ canh ghi hôm xảy ra án người bị buộc tội còn đang bị giữ ở trạm. Án oan được rửa.','Sổ canh năm ấy mối ăn mất đúng trang cần xem.',{fame:12,tri:1,m:3,liem:2},{tam:-5,m:1});
thao('q_thu_thue','Chia kỳ nộp theo mùa gặt, ai khó thì cho khất có người bảo lãnh','Dân nộp đủ mà không ai phải bán trâu. Sổ thuế đẹp, tiếng cũng đẹp.','Cấp trên thúc gấp, phép chia kỳ không kịp.',{fame:8,fav:4,m:3,tam:4},{fav:-3,m:1,tam:-3});
thao('q_thien_tai','Mở kho cứu đói theo sổ đinh, bắt người nhận làm công đắp đê','Dân có cơm, đê có người đắp, kho không thất thoát một đấu.','Việc nhiều người ít, phát chậm mất mấy ngày.',{fame:11,fav:4,m:3,eq:1},{fame:-3,m:1,tam:-4});
thao('qt3_kho_luong','Cân lại từng gian, đối với phiếu nhập từ ba vụ trước','Chỗ hụt nằm gọn trong hai chuyến nhập khống, có chữ ký người nhận. Mình sạch tội, kẻ ăn bớt hết đường chối.','Phiếu cũ đã bị rút mất mấy tờ, manh mối đứt giữa chừng.',{fame:8,risk:-12,m:3,tri:1},{risk:6,m:1,tam:-4},42);
thao('qt_giam_sat','Chủ động nộp sổ chi tiêu của nha môn cho ngự sử xem','Sổ ghi từng đồng, ngự sử không tìm được kẽ hở, đành rút người về.','Ngự sử bới ra một khoản chi chưa kịp ghi lý do.',{fame:6,risk:-15,m:2,liem:2},{risk:8,m:1,tam:-4});
thao('v64_thu_lai_boi_gia','Đối sổ thu của thư lại với biên lai dân còn giữ','Biên lai và sổ chênh nhau từng khoản, thư lại quỳ xin tội.','Dân sợ thư lại, không ai dám đưa biên lai ra.',{fame:8,liem:3,m:3,tam:4},{m:1,tam:-3});
});
