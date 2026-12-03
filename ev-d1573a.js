/* Bách Niên Thế Gia · 7.0.0-d.1.5.73 · GẮN ĐÚNG NGƯỜI THÂN (đợt 1 của danh sách việc còn lại, chủ dự án 30/11 "làm đi"; luật 0.16).
   (1) Chuyện người đã gả đi hoặc đi ở rể gửi cho gia chủ: gia chủ không phải cha mẹ thì gọi người ấy bằng tên, không viết "con gái", "đón con"; người đi ở rể là đàn ông thì "nhà vợ".
   (2) Chuyện trẻ con có cha mẹ chỉ nhắc cha mẹ còn sống đang ở trong nhà.
   (3) Quan về chịu tang chỉ khi cha hoặc mẹ thật vừa mất. */
(function(){
const G=()=>window.BNTG;const S=()=>G().S();
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const song=id=>{const p=G().P(id);return p&&p.dead==null&&!p.left?p:null};
const chaMe=c=>((c&&c.parents)||[]).map(song).filter(Boolean);
/* gọi cha mẹ đúng người đang còn */
const goiCM=L=>L.length>1?'Cha mẹ':L[0].g==='nữ'?'Mẹ':'Cha';
const GADI=['v62_xg_ve_tham','v62_xg_bi_bat_nat','v62_xg_thong_gia_nho','v62_xg_ly_hon_ve','xg_qua_tet','xg_chu_mau','xg_chau_ngoai','xg_thong_gia_giup','xg_nha_chong_nan'];
const TEN={v62_xg_ve_tham:'Người gả xa về thăm',v62_xg_bi_bat_nat:'Bị nhà chồng hắt hủi',xg_qua_tet:'Quà Tết từ nhà thông gia',xg_chu_mau:'Làm chủ mẫu nhà chồng'};
/* sửa một câu theo quan hệ của người nhận (c) với người đã đi (p) */
function suaCau(t,c,p){if(typeof t!=='string'||!p)return t;const n=esc(p.given);const ruot=!!(p.parents||[]).includes(c&&c.id);const trai=p.g==='nam';
  let s=t;
  if(!ruot){s=s.split('nhà con gái gả đi như bát nước đổ đi').join('\u0001')
    .split('Con gái đã gả đi, phải nhẫn nhịn').join(trai?n+' đã đi ở rể, đành để tự lo':n+' đã gả đi, đành khuyên nhẫn nhịn')
    .split('Đón con về nhà').join('Đón '+n+' về nhà').split('Mở cửa đón con về').join('Mở cửa đón '+n+' về').split('Mở tiệc nhỏ đón con').join('Mở tiệc nhỏ đón '+n)
    .split('Gửi tiền riêng để con có chỗ dựa').join('Gửi tiền để '+n+' có chỗ dựa').split('Gửi con mang quà về biếu').join('Gửi '+n+' mang quà về biếu')
    .split('Gửi thư dặn con giữ nếp nhà').join('Gửi thư dặn '+n+' giữ nếp nhà').split('Nhắn con giữ gìn sức khỏe').join('Nhắn '+n+' giữ gìn sức khỏe')
    .split('Hai người con').join('Hai người').split('Con gái khóc cạn nước mắt').join(n+' khóc cạn nước mắt').split('Nhà mình là nhà của con').join('Nhà mình vẫn là nhà của '+n)
    .split('kèm thư hỏi thăm cha mẹ').join('kèm thư hỏi thăm cả nhà').split('nhà mẹ đẻ').join('nhà cũ')
    .split('\u0001').join('nhà con gái gả đi như bát nước đổ đi')}
  if(trai){s=s.split('nhà con gái gả đi như bát nước đổ đi').join('con đã đi ở rể là người nhà khác').split('nhà chồng').join('nhà vợ').split('Nhà chồng').join('Nhà vợ').split('theo chồng về').join('cùng vợ về').split('gả về nhà').join('ở rể nhà').split('Người gả xa').join('Người ở rể')}
  return s}
window.EVPATCH=window.EVPATCH||[];
window.EVPATCH.push(function(E){
  const by={};E.forEach(e=>by[e.id]=e);
  for(const id of GADI){const e=by[id];if(!e||e.__g1573)continue;e.__g1573=1;
    if(TEN[id]){const ten=TEN[id];try{Object.defineProperty(e,'t',{configurable:true,enumerable:true,get(){return ten},set(){}})}catch(x){}}
    const nguoi=d=>d&&d.xg?G().P(d.xg):null;
    const x0=e.x;e.x=function(c,d){return suaCau(typeof x0==='function'?x0.call(this,c,d):x0,c,nguoi(d))};
    const o0=e.o;e.o=function(c,d){const arr=(typeof o0==='function'?o0.call(this,c,d):o0)||[];const p=nguoi(d);return arr.map(o=>{const q=Object.assign({},o);if(q.l)q.l=suaCau(q.l,c,p);if(q.s)q.s=suaCau(q.s,c,p);
      ['f','y','n'].forEach(k=>{if(typeof q[k]==='function'){const f=q[k];q[k]=function(cc){return suaCau(f.apply(this,arguments),cc||c,p)}}});return q})}}
  /* trẻ theo cha mẹ đi chợ: phải còn đủ cha mẹ, vì có lựa chọn xin mẹ */
  const cho=by.c631_tre_di_cho;if(cho&&!cho.__g1573){cho.__g1573=1;const c0=cho.c;cho.c=function(c,d){const L=chaMe(c);if(!(L.some(p=>p.g==='nữ')&&L.some(p=>p.g==='nam')))return false;return typeof c0==='function'?c0.call(this,c,d):true}}
  /* học chữ, học nghề: không còn cha mẹ thì người ấy hoặc người lớn trong nhà tính */
  for(const id of ['c631_hoc_chu_chua','d631_hoc_nghe_gom']){const e=by[id];if(!e||e.__g1573)continue;e.__g1573=1;
    const x0=e.x;e.x=function(c,d){let s=typeof x0==='function'?x0.call(this,c,d):x0;const L=chaMe(c);const ten=esc(c.given); /* lời kể gốc chỉ gọi tên riêng */
      if(L.length)return s.split('Cha mẹ '+ten).join(goiCM(L)+' '+ten);
      return s.split('Cha mẹ '+ten+' đang cân nhắc có nên cho con đi.').join(ten+' đứng nghe ngoài cửa lớp, đang tính có nên theo học.').split('Cha mẹ '+ten+' đắn đo về chuyện này.').join(ten+' đắn đo về chuyện này.')};
    const o0=e.o;e.o=function(c,d){const arr=(typeof o0==='function'?o0.call(this,c,d):o0)||[];if(chaMe(c).length)return arr;
      const D={'Cho đi học đều đặn':'Đi học đều đặn','Cho đi những buổi nông nhàn':'Đi những buổi nông nhàn','Giữ ở nhà phụ việc':'Ở nhà làm việc','Cho học việc một năm':'Học việc một năm','Cho đi học những ngày nghỉ':'Đi học những ngày nghỉ','Không cho, nhà cần người làm ruộng':'Thôi, còn phải làm lụng kiếm ăn'};
      return arr.map(o=>D[o.l]?Object.assign({},o,{l:D[o.l]}):o)}}
  /* người bạn cũ của cha: nhân vật phải có cha trong gia phả */
  const b89=by.kn_89;if(b89&&!b89.__g1573){b89.__g1573=1;const c0=b89.c;b89.c=function(c,d){if(!((c.parents||[]).length))return false;return typeof c0==='function'?c0.call(this,c,d):true}}
  /* quan về chịu tang: chỉ do việc cha mẹ thật vừa mất gọi tới */
  const tg=by.cd_39;if(tg&&!tg.__g1573){tg.__g1573=1;tg.fixed=1;tg.c=null;
    tg.x=function(c,d){const m=d&&d.pid?G().P(d.pid):null;const ai=m?(m.g==='nữ'?'mẹ':'cha')+' là '+esc(G().nameOf(m)):'một người sinh thành';
      return `Tin buồn tới nha môn: ${ai} của ${esc(G().nameOf(c))} đã qua đời. Luật triều định quan phải rời chức về chịu tang hai mươi bảy tháng. Chỉ khi vua giữ lại mới được ở.`};
    const o0=tg.o;tg.o=function(c,d){const arr=(typeof o0==='function'?o0.call(this,c,d):o0)||[];if(c.g!=='nữ')return arr;return arr.map(o=>{const q=Object.assign({},o);['f','y','n'].forEach(k=>{if(typeof q[k]==='function'){const f=q[k];q[k]=function(){return String(f.apply(this,arguments)).split('Ông ấy không bỏ đạo hiếu').join('Bà ấy không bỏ đạo hiếu')}}});return q})}}
  /* người quen đổi đời: không còn giới thiệu bằng cảnh khốn khó ngày xưa */
  const td=by.np_thanh_dat;if(td&&!td.__g1573){td.__g1573=1;const x0=td.x;td.x=function(c,d){const n=d&&d.npc?G().tie.get(d.npc):null;if(n&&/ăn xin|ăn mày|bần cùng|nghèo|sa cơ|khốn/.test(n.nghe||''))n.nghe='người năm xưa còn khốn khó';return x0.call(this,c,d)}}
  /* người nhà ngỏ ý ở lại lo cho cha mẹ: chỉ nhắc người còn sống */
  const yn=by.gd_y_nguyen;if(yn&&!yn.__g1573){yn.__g1573=1;const x0=yn.x;yn.x=function(c,d){let s=x0.call(this,c,d);const w=d&&d.who?G().P(d.who):null;if(w){const L=chaMe(w);s=s.split('lo cho cha mẹ').join(L.length?'lo cho '+goiCM(L).toLowerCase():'lo việc nhà')}return s}}
  /* thư nhà, phép về quê: phải còn người nhà */
  const conAi=c=>S().people.some(p=>p.id!==c.id&&p.dead==null&&!p.left&&(p.id===c.spouse||(c.parents||[]).includes(p.id)||(p.parents||[]).includes(c.id)||(p.parents||[]).some(i=>(c.parents||[]).includes(i))||(p.hh===c.hh&&!p.away)));
  for(const id of ['qn653_thu_nha','qn631_nghi_phep_que']){const e=by[id];if(!e||e.__g1573)continue;e.__g1573=1;const c0=e.c;e.c=function(c,d){if(!conAi(c))return false;return typeof c0==='function'?c0.call(this,c,d):true}}
  const pv=by.qn631_nghi_phep_que;if(pv){const o0=pv.o;pv.o=function(c,d){const arr=(typeof o0==='function'?o0.call(this,c,d):o0)||[];if(chaMe(c).length)return arr;const co=!!c.spouse||G().kidsOf(c).some(k=>k.dead==null);
    return arr.map(o=>{const q=Object.assign({},o);['f','y','n'].forEach(k=>{if(typeof q[k]==='function'){const f=q[k];q[k]=function(){return String(f.apply(this,arguments)).split('Cha mẹ, vợ con mừng khôn xiết.').join(co?'Vợ con mừng khôn xiết.':'Người nhà mừng khôn xiết.').split('Cha mẹ mừng khôn xiết.').join('Người nhà mừng khôn xiết.')}}});return q})}}
  /* án vô ý làm chết người xảy ra trong doanh trại thì không có xóm */
  const l8=by.lw_08;if(l8&&!l8.__g1573){l8.__g1573=1;const x0=l8.x;l8.x=function(c,d){const s=typeof x0==='function'?x0.call(this,c,d):x0;return c.away&&c.away.type==='army'?s.split('Cả xóm nhìn.').join('Cả doanh đổ ra xem.'):s}}
});
/* d.1.5.79 (chủ dự án 2/12: "các cốt truyện chỉ xảy ra 1 lần trong 1 lần chơi"): những cốt truyện mở bằng sự kiện ngẫu nhiên mà trước đây chưa đánh dấu mở đầu */
window.EVPATCH.push(function(E){
  const COT=['gj_03','lh_quan_cau_than','kinh_dua_nguoi','qt1_mon_sinh'];
  E.forEach(e=>{if(COT.includes(e.id))e.opener=1});
  /* hai đường phò mã trong cung là một cốt truyện */
  const pm=['pc_0','pc_c0'];
  E.forEach(e=>{if(!pm.includes(e.id)||e.__pm1579)return;e.__pm1579=1;e.opener=1;const c0=e.c;e.c=function(c,d){const n=G().S().evn||{};if(pm.some(i=>n[i]))return false;return typeof c0==='function'?c0.call(this,c,d):true}});
});
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
  X.yearly.push(function(){const s=X.S;if(!s||s.over)return;
    X.alive().forEach(c=>{if(!X.inClan(c)||c.job!=='quan'||(c.lv||0)<2)return;const a=X.age(c);if(a<20||a>68)return;
      const m=(c.parents||[]).map(X.P).find(p=>p&&p.dead!=null&&!p.left&&s.t-p.dead<=12);if(!m)return;c.flags=c.flags||{};if(c.flags.tang39===m.id)return;c.flags.tang39=m.id;
      X.enqueue('ev',c.id,{ev:'cd_39',data:{pid:m.id}})})});
});
})();
