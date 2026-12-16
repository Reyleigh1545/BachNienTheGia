/* Bách Niên Thế Gia · 7.0.0-d.1.5.88 · QUAN TRƯỜNG, SỰ KIỆN (logic ở engine-qt.js).
   qt_viec: đầu năm chọn cách làm việc của chức (cấp trên thật có thẻ).
   qt_debat: cấp trên đề bạt, Khảo công ty duyệt, Hoàng đế phê (từ Ngũ phẩm); nhận hay xin ở lại.
   qt_dieu: bị cấp trên làm khó điều đi xa, hoặc cấp trên cố ý điều đi thử sức. */
window.EVF.push(G=>{
const {R,fx,esc,chance}=G;const S=()=>G.S();const N=c=>esc(c.given);const FM=v=>G.fmtMoney(v);const Q=()=>G.kc;
const T=d=>d&&d.npc?G.tie.get(d.npc):null;
const QT=o=>Object.assign({tags:{},k:'Quan trường',job:['quan'],fixed:1},o);
const ghe=c=>c.seat&&G.seatTm&&G.seatTm(c.seat);
const ten=k=>esc(G.seatName?G.seatName(k):k);
const tra=(t,v)=>`<span class="fx"><span class="${v>=0?'up':'down'}">${t} ${v>=0?'+':'−'}${Math.abs(v)}</span></span>`;
/* d.1.5.96: cách làm của quan đổi thật lòng dân, trật tự khu ghế đóng */
const vung=(c,dl,dt)=>{try{const W=G.seatWh&&G.seatWh(c.seat);if(!W||!W.local)return '';const kt=G.kt&&G.kt.ensure?G.kt.ensure():S().kt;const k=kt&&kt.k&&kt.k[W.p];if(!k)return '';k.long=Math.max(0,Math.min(100,(k.long||50)+dl));k.trat=Math.max(0,Math.min(100,(k.trat||50)+dt));return tra('Lòng dân trong vùng',dl)+tra('Trật tự trong vùng',dt)}catch(e){return ''}};
/* d.1.5.115: một câu kết quả cho mỗi hướng trọng tâm */
const KQ={de:'Mùa khô năm ấy đê được đắp cao, mương được nạo vét.',nong:'Phu dịch giảm, nhà nông có thêm ngày ra đồng.',an_dan:'Lính tuần đêm khắp các ngả, trộm cắp vãn hẳn.',kien:'Công đường mở từ sáng tới tối, đơn kiện không còn dồn đống.',
 du:'Ngạch thuế thu đủ và sớm; dân thì kêu khó.',khoan:'Nhà nghèo được giãn hạn, nhà giàu phải nộp trước.',so:'Thức khuya rà sổ, lòi ra nhiều đinh và ruộng khai thiếu.',cho:'Thuế chợ nhẹ đi, thuyền buôn ghé bến đông hơn.',
 tra:'Mỗi án đều tra tới gốc, chậm mà ít oan.',nhanh:'Án xử trong ngày, rương án tồn vơi dần.',tuan:'Đêm nào cũng dẫn lính đi tuần, mấy ổ trộm bị bắt.',nguc:'Ngục được sửa lại, mấy người giam lâu được xét lại án.',
 thi:'Học trò học ngày học đêm, kỳ thi tới nhiều người đỗ.',ngheo:'Lớp mở thêm buổi tối cho con nhà nghèo, chỉ lấy học phí tượng trưng.',sach:'Soạn xong một tập bài giảng, học trò chép truyền tay.',giao:'Danh sĩ trong vùng về giảng, văn nhân kéo tới đàm đạo.',
 hac:'Sổ hặc dày lên, nhiều nha môn bắt đầu dè chừng.',gian:'Sớ can gián dâng lên, triều đình bàn tán.',hoa:'Chỉ hặc việc lớn, các nha môn dễ thở hơn.',dan:'Cổng nha mở nhận đơn kêu oan, đơn tới mỗi ngày.',
 han:'Giấy tờ không trễ hạn một ngày nào.',gon:'Bỏ bớt mấy lệ giấy tờ thừa, việc trong nha chạy nhanh hơn.',giao_kinh:'Đi lại thăm hỏi các nha môn, việc nhờ đâu được đó.',kem:'Kèm mấy thư lại mới, họ làm việc ra dáng hơn.',
 le:'Việc giao hết cho nha lại; lễ vào đều, dân bị hạch sách.'};
return [
QT({id:'qt_viec',t:'Việc của chức',
 x:(c,d)=>{const Tm=ghe(c);if(!Tm||!Q())return `${N(c)} lo việc quan như mọi năm.`;const n=d.sup&&G.tie.get(d.sup);if(n)d.npc=n.id;const v=Q().viec(Tm);const q=Q().qk(c);const h=q.h[q.h.length-1];
  /* d.1.5.113 (Tin 63: lời kể dài dòng): còn hai câu; cấp trên đã có thẻ chân dung ở đầu hộp */
  return `${N(c)}, ${ten(c.seat)}: ${v[0]}. Chỉ tiêu năm nay ${Q().chiTieu(Tm)} điểm${h?` (năm rồi ${h.sc}, ${['không đạt','đạt','vượt'][h.gr]})`:''}; việc trọng tâm chọn hôm nay giữ ba năm.`},
 /* d.1.5.115 (Tin 69): chọn việc trọng tâm theo loại ghế (bảng TRONG ở engine-qt.js), không còn thang tận tâm, đúng phận, buông, biếu */
 o:(c,d)=>{const Tm=ghe(c);if(!Tm||!Q()||!Q().trongDS)return [{l:'Thôi',f:()=>''}];
  return Q().trongDS(Tm,c).map(F=>({l:F.l,f:cc=>{cc.flags.qtCach=F.k;cc.flags.qtE=Q().trongE(cc,F);const a=Q().trongAp(cc,F);const me=Object.assign({},a.me);
   if(me.qhSup){const [sp,v]=me.qhSup;me.qh=G.tie.rel(sp,v,'cách làm việc của cấp dưới');delete me.qhSup}
   return (KQ[F.k+'_'+Tm.tag]||KQ[F.k]||'')+a.dong.map(([t,v])=>tra(t,v)).join('')+fx(cc,me)}}))}}),
QT({id:'qt_debat',t:'Đề bạt',
 x:(c,d)=>{const n=d.sup&&G.tie.get(d.sup);if(n)d.npc=n.id;const Tm=G.seatTm(d.key);
  /* d.1.5.113 (Tin 63): rút còn một, hai câu */
  const buoc=`${d.supN?esc(d.supN):'Cấp trên'} đề bạt ${N(c)} lên ${ten(d.key)} (${G.phTxt?G.phTxt(Tm).toLowerCase():''}${d.xa===2?', ở nơi xa':''}).`;
  if(!d.okK)return buoc+` Khảo công ty gạt đi vì công chưa đủ nổi bật.`;
  if(!d.okV)return buoc+` ${esc(d.vua)} chưa phê.`;
  return buoc+` ${d.vua?esc(d.vua)+' đã phê':'Khảo công ty đã duyệt'}, chiếu bổ đã tới.`},
 o:(c,d)=>{const n=T(d);if(!d.okK||!d.okV)return [{l:'Đành chờ năm sau',f:cc=>'Ghế cũ vẫn ngồi, việc cũ vẫn làm. Sang năm lại có kỳ khảo công.'+fx(cc,{tam:-4})},
    ...(n?[{l:`Tới tạ ${esc(n.n)} đã có lòng`,f:cc=>{const r=G.tie.rel(n,5,'được cảm tạ');return 'Cấp trên gật đầu, dặn cứ làm tốt việc.'+fx(cc,{tam:-1,qh:r})}}]:[])];
  return [{l:'Nhận chức',f:cc=>{const ok=Q().nhan(cc,d.key,'được đề bạt lên');if(!ok)return 'Ghế vừa có người khác nhận.';if(n)G.tie.rel(n,4,'đề bạt người giỏi');return `Nhận ấn ${ten(d.key)}.`+fx(cc,{fame:6+G.seatTm(d.key).r*3,tam:8})}},
   {l:'Xin ở lại chức cũ',f:cc=>{const q=Q().qk(cc);q.v=Math.max(0,q.v-1);return 'Được ở lại; người trong nha khen không ham chức.'+fx(cc,{fame:4,tam:-2})}}]}}),
QT({id:'qt_dieu',t:'Điều đi nơi khác',
 x:(c,d)=>{const n=d.sup&&G.tie.get(d.sup);if(n)d.npc=n.id;const W=G.seatWh&&G.seatWh(d.key);const p=W?(window.D.PROV[W.p]||{}).n:'nơi xa';
  return d.why==='thu'?`${d.supG?esc(d.supG)+' '+esc(d.supN):'Cấp trên'} muốn thử sức ${N(c)}: điều sang làm ${ten(d.key)} ở ${esc(p)}, cùng bậc, nơi việc khó và xa. Làm tốt ở đó thì lần sau chỉ cần một lần vượt chỉ tiêu là được đề bạt.`
   :`${d.supG?esc(d.supG)+' '+esc(d.supN):'Cấp trên'} vốn không ưa ${N(c)}, nay dâng tờ điều sang làm ${ten(d.key)} ở ${esc(p)}, cùng bậc nhưng xa xôi, việc khó.`},
 o:(c,d)=>{const n=T(d);const L=[{l:'Nhận lệnh lên đường',f:cc=>{const ok=Q().nhan(cc,d.key,d.why==='thu'?'được điều đi thử sức ở':'bị điều đi xa, nhận');if(!ok)return 'Ghế vừa có người khác nhận, lệnh điều thôi.';if(d.why==='thu')cc.flags.qtThu=1;return 'Thu xếp ấn tín, lên đường nhận việc mới.'+fx(cc,{tam:d.why==='thu'?-2:-6})}}];
  L.push({l:'Cáo bệnh xin ở lại',r:[{eq:0.7,mi:0.3},d.why==='thu'?50:62],y:cc=>'Tờ cáo bệnh được chấp, lệnh điều tạm gác.'+fx(cc,{tam:-1}),n:cc=>{const q=Q().qk(cc);q.v=Math.max(0,q.v-1);const r=n?G.tie.rel(n,-6,'bị cáo bệnh né lệnh'):0;return 'Cấp trên biết là cáo bệnh giả, ghi vào hồ sơ.'+fx(cc,Object.assign({fame:-4,tam:-4},n?{qh:r}:{}))}});
  L.push({l:'Dâng đơn từ quan',f:cc=>{G.enqueue('resign',cc.id);return 'Dâng đơn xin về.'}});return L}})
];
});
