// Lọc kết quả tools/giatien.js (Tin 57). Chạy: node tools/giatien-loc.js <tệp ra của giatien.js>... [--md tệp.md]
// Đổi tiền đo được ra giá ở Thường dân, Hương thân, Thế gia theo thang của sự kiện (ms CHI, th THU, phang một giá, còn lại NHẸ), rồi gom bốn nhóm:
//  GIACHO   đồ, dịch vụ có giá chợ (từ d.1.5.110 chỉ còn bắt ở thang CHI) (rượu, đò, giấy bút, quà nhỏ…) mà còn nhân theo bậc nhà
//  NGUOITRA người khác trả, tạ, biếu cho mình mà nhân theo bậc nhà mình (người trả nghèo thì đánh dấu)
//  CONGDONG việc làng cùng tầm (đình, chùa, cứu đói, cứu tế, đê, giếng, trạm thuốc…) đặt cạnh nhau để so cỡ
//  TRE      sự kiện cho người dưới 16 tuổi gặp mà có lựa chọn chi công quỹ lớn
const fs=require('fs');const A=process.argv.slice(2);const mdI=A.indexOf('--md');const md=mdI>=0?A[mdI+1]:null;const files=A.filter((a,i)=>mdI<0||(i!==mdI&&i!==mdI+1));
const CHI=[1,2,4,10,30,100,300],THU=[1,1.5,2.5,4,7,12,20],NHE=[1,1.3,1.8,2.5,3.5,5,7];
let hs=2;const EV=[];for(const f of files){for(const l of fs.readFileSync(f,'utf8').split('\n')){if(l.startsWith('KQ::')){const k=JSON.parse(l.slice(4));if(k.hs)hs=k.hs}if(l.startsWith('EV::'))EV.push(JSON.parse(l.slice(4)))}}
const T0=CHI.indexOf(hs);if(T0<0)throw new Error('hs lạ '+hs);
/* d.1.5.110: trong sự kiện chỉ thang CHI (e.ms) còn nhân theo bậc; còn lại một giá */
const tb=e=>e.phang?null:e.ms?CHI:null;const thang=e=>e.phang?'một giá (bệnh, thầy)':e.ms?'CHI':'một giá';
const gia=(e,d,t)=>{const b=tb(e);return b?Math.round(d*b[t]/b[T0]):d};
const fm=v=>{const a=Math.abs(v),s=v<0?'−':'+';return a>=1000?s+(Math.round(a/100)/10).toString().replace('.',',')+' bạc':s+a+' đ'};
const ba=(e,d)=>`${fm(gia(e,d,1))} · ${fm(gia(e,d,3))} · ${fm(gia(e,d,5))}`;
const RE_CHO=/rượu|chén|bình trà|nước chè|đò|thuê xe|giấy bút|giấy|bút|mực|chăn|than củi|bánh|quà nhỏ|chút quà|chút lễ|lễ mọn|lễ nhỏ|ít tiền|thuốc nam|bát cơm|bữa cơm|vé|hạt giống|con gà|con mèo|áo|vải|sách|nến|hương|vàng mã|đồ chơi|kẹo|lộ phí|tiền xe|cơm nước|ăn trọ|trọ/i;
const RE_TRA=/tạ ơn|lễ tạ|biếu|trả công|đền|cảm ơn|gửi tặng|tặng|thưởng|đáp lễ|tiền công|công xá/i;
const RE_NGHEO=/nghèo|bà lão|ông lão|bà cụ|ông cụ|mẹ nó|cha nó|ăn mày|góa|mồ côi|túng|đói|lưu dân|tá điền|người hầu|gia nhân/i;
const RE_LANG=/đình|chùa|miếu|cứu đói|phát gạo|phát chẩn|chẩn|cứu tế|giếng|đê|cầu|trạm thuốc|nghĩa trang|quyên|lương thực|mở kho|dựng trường|sửa đường|đắp/i;
const N={GIACHO:[],NGUOITRA:[],CONGDONG:[],TRE:[]};
for(const e of EV){const amin=e.age?e.age[0]:16; /* sự kiện không ghi tuổi không ra cho người dưới 16 (eligible) */
 for(const o of e.o){const ds=Object.entries(o.d).filter(([,v])=>Math.abs(v)>=1);if(!ds.length)continue;
  const am=ds.filter(([,v])=>v<0).map(([,v])=>v),du=ds.filter(([,v])=>v>0).map(([,v])=>v);
  const kq=[o.kf,o.ky,o.kn].filter(Boolean).join(' / ');const dong=(d)=>`${e.id} «${e.t}» [${thang(e)}${e.ky?', kỳ ngộ':''}] "${o.l}" ${ba(e,d)}`;
  if(am.length){const d=Math.min(...am);
   if(tb(e)&&(RE_CHO.test(o.l)||RE_CHO.test(o.s||'')))N.GIACHO.push(dong(d));
   if(RE_LANG.test(o.l)||RE_LANG.test(e.t))N.CONGDONG.push({g:gia(e,d,3),s:dong(d)});
   if(amin<16&&!/Con nhỏ|Con trẻ/.test(e.k)&&gia(e,d,3)<=-1500)N.TRE.push(`${dong(d)} · tuổi ${e.age?e.age.join('–'):'?'}`)}
  if(du.length){const d=Math.max(...du);if(tb(e)&&(RE_TRA.test(kq)||RE_TRA.test(o.l))){const ng=RE_NGHEO.test(e.x)||RE_NGHEO.test(kq);N.NGUOITRA.push((ng?'NGHÈO ':'')+dong(d)+` ‖ ${kq.slice(0,90)}`)}}}}
N.CONGDONG.sort((a,b)=>a.g-b.g);N.CONGDONG=N.CONGDONG.map(x=>x.s);
const T={GIACHO:'Đồ, dịch vụ giá chợ còn nhân theo bậc nhà',NGUOITRA:'Người khác trả cho mình, nhân theo bậc nhà mình',CONGDONG:'Việc làng cùng tầm, xếp theo giá ở Hương thân (đắt nhất trước)',TRE:'Người dưới 16 tuổi gặp mà có lựa chọn chi từ 1,5 bạc ở Hương thân'};
let s=`Giá ghi theo thứ tự: Thường dân · Hương thân · Thế gia. ${EV.length} sự kiện có tiền.\n`;
for(const k in N){s+=`\n## ${k}: ${T[k]} (${N[k].length})\n`+N[k].map(x=>'- '+x).join('\n')+'\n'}
if(md)fs.writeFileSync(md,s);console.log(s.length>20000?s.slice(0,20000)+'\n…(cắt, xem tệp)':s);
