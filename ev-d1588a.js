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
return [
QT({id:'qt_viec',t:'Việc của chức',
 x:(c,d)=>{const Tm=ghe(c);if(!Tm||!Q())return `${N(c)} lo việc quan như mọi năm.`;const n=d.sup&&G.tie.get(d.sup);if(n)d.npc=n.id;const v=Q().viec(Tm);const q=Q().qk(c);const h=q.h[q.h.length-1];
  return `${c.flags.qtVS===c.seat&&c.flags.qtCach!=null?'Đã ba năm ở chức, ':'Mới nhận chức, '}${N(c)} giữ chức ${ten(c.seat)}. Việc của chức là ${v[0]}. Cuối năm ${n?esc(n.n)+', cấp trên trực tiếp,':'cấp trên'} sẽ xét công; chỉ tiêu năm nay là ${Q().chiTieu(Tm)} điểm.${h?` Năm rồi được ${h.sc} điểm, ${['không đạt','đạt','vượt'][h.gr]} chỉ tiêu.`:''}${q.v?` Ở ghế này đã ${q.v} lần vượt chỉ tiêu.`:''} Cách làm chọn hôm nay giữ cho tới khi đổi ghế hoặc ba năm sau.`},
 o:(c,d)=>{const Tm=ghe(c);if(!Tm||!Q())return [{l:'Thôi',f:()=>''}];const v=Q().viec(Tm);const n=T(d);const b=Q().bong(c);const bieu=b*3;
  const L=[{l:v[1],f:cc=>{cc.flags.qtE=cc.flags.qtCach=1;return 'Việc trong nha chạy đều, người trong vùng thấy quan tận tụy. Mỗi năm vất vả, công khảo cao.'+vung(cc,3,2)+fx(cc,{tam:-3,suc:-2,m:1})}},
   {l:'Làm đúng phận, việc nào ra việc nấy',f:cc=>{cc.flags.qtE=cc.flags.qtCach=0;return 'Không ai khen, không ai trách.'+fx(cc,{tam:1})}},
   {l:'Buông cho nha lại, nhận lễ của kẻ cầu cạnh',f:cc=>{cc.flags.qtE=cc.flags.qtCach=-1;return 'Lễ vào đều đặn mỗi năm, việc trong nha thì để thư lại lo. Dân trong vùng bị nha lại hạch sách.'+vung(cc,-3,-2)+fx(cc,{purse:b*2,liem:-4})}}];
  if(n)L.push({l:`Biếu ${esc(n.n)} (${FM(bieu)})`,c:()=>(c.purse||0)>=bieu||G.money()>=bieu,f:cc=>{cc.flags.qtE=cc.flags.qtCach=0;const tui=(cc.purse||0)>=bieu;const r=G.tie.rel(n,10,'được biếu lễ');return `${esc(n.n)} nhận lễ, cười nói vui vẻ.`+fx(cc,Object.assign(tui?{purse:-bieu}:{money:-bieu},{liem:-2,qh:r}))}});
  return L}}),
QT({id:'qt_debat',t:'Đề bạt',
 x:(c,d)=>{const n=d.sup&&G.tie.get(d.sup);if(n)d.npc=n.id;const Tm=G.seatTm(d.key);
  const buoc=`${d.supG?esc(d.supG)+' '+esc(d.supN):'Cấp trên'} dâng tờ đề bạt ${N(c)} lên ${ten(d.key)}, ${G.phTxt?G.phTxt(Tm).toLowerCase():''}${d.xa===0?', ngay trong tỉnh':d.xa===1?', ở khu kề':', ở nơi xa'}. Tờ ấy qua Khảo công ty bộ Lại${d.kcN?' ('+esc(d.kcN)+')':''}${d.vua?', rồi trình '+esc(d.vua)+' vì là chức từ Ngũ phẩm':''}.`;
  if(!d.okK)return buoc+` Khảo công ty gạt đi: công chưa đủ nổi bật so với người khác cùng xin. Lần vượt chỉ tiêu này coi như bỏ.`;
  if(!d.okV)return buoc+` Khảo công ty đã duyệt, nhưng ${esc(d.vua)} chưa phê. Lần vượt chỉ tiêu này coi như bỏ.`;
  return buoc+` Khảo công ty duyệt${d.vua?', '+esc(d.vua)+' phê':''}. Chiếu bổ đã tới.`},
 o:(c,d)=>{const n=T(d);if(!d.okK||!d.okV)return [{l:'Đành chờ năm sau',f:cc=>fx(cc,{tam:-4})},
    ...(n?[{l:`Tới tạ ${esc(n.n)} đã có lòng`,f:cc=>{const r=G.tie.rel(n,5,'được cảm tạ');return 'Cấp trên gật đầu, dặn cứ làm tốt việc.'+fx(cc,{tam:-1,qh:r})}}]:[])];
  return [{l:'Nhận chức',f:cc=>{const ok=Q().nhan(cc,d.key,'được đề bạt lên');if(!ok)return 'Ghế vừa có người khác nhận.';if(n)G.tie.rel(n,4,'đề bạt người giỏi');return `Nhận ấn ${ten(d.key)}.`+fx(cc,{fame:6+G.seatTm(d.key).r*3,tam:8})}},
   {l:'Xin ở lại chức cũ',f:cc=>{const q=Q().qk(cc);q.v=Math.max(0,q.v-1);return 'Tờ xin ở lại được chấp. Người trong nha khen là không ham chức.'+fx(cc,{fame:4,tam:-2})}}]}}),
QT({id:'qt_dieu',t:'Điều đi nơi khác',
 x:(c,d)=>{const n=d.sup&&G.tie.get(d.sup);if(n)d.npc=n.id;const W=G.seatWh&&G.seatWh(d.key);const p=W?(window.D.PROV[W.p]||{}).n:'nơi xa';
  return d.why==='thu'?`${d.supG?esc(d.supG)+' '+esc(d.supN):'Cấp trên'} muốn thử sức ${N(c)}: điều sang làm ${ten(d.key)} ở ${esc(p)}, cùng bậc, nơi việc khó và xa. Làm tốt ở đó thì lần sau chỉ cần một lần vượt chỉ tiêu là được đề bạt.`
   :`${d.supG?esc(d.supG)+' '+esc(d.supN):'Cấp trên'} vốn không ưa ${N(c)}, nay dâng tờ điều sang làm ${ten(d.key)} ở ${esc(p)}, cùng bậc nhưng xa xôi, việc khó.`},
 o:(c,d)=>{const n=T(d);const L=[{l:'Nhận lệnh lên đường',f:cc=>{const ok=Q().nhan(cc,d.key,d.why==='thu'?'được điều đi thử sức ở':'bị điều đi xa, nhận');if(!ok)return 'Ghế vừa có người khác nhận, lệnh điều thôi.';if(d.why==='thu')cc.flags.qtThu=1;return 'Thu xếp ấn tín, lên đường nhận việc mới.'+fx(cc,{tam:d.why==='thu'?-2:-6})}}];
  L.push({l:'Cáo bệnh xin ở lại',r:[{eq:0.7,mi:0.3},d.why==='thu'?50:62],y:cc=>'Tờ cáo bệnh được chấp, lệnh điều tạm gác.'+fx(cc,{tam:-1}),n:cc=>{const q=Q().qk(cc);q.v=Math.max(0,q.v-1);const r=n?G.tie.rel(n,-6,'bị cáo bệnh né lệnh'):0;return 'Cấp trên biết là cáo bệnh giả, ghi vào hồ sơ.'+fx(cc,Object.assign({fame:-4,tam:-4},n?{qh:r}:{}))}});
  L.push({l:'Dâng đơn từ quan',f:cc=>{G.enqueue('resign',cc.id);return 'Dâng đơn xin về.'}});return L}})
];
});
