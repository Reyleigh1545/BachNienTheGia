/* Bách Niên Thế Gia · 7.0.0-d.1.5.84 · GIANG HỒ PHẦN 1, SỰ KIỆN (chủ dự án 3/12; luật ở engine-gh.js).
   Mới: gh_bau_minh_chu (chưởng môn người chơi dự họp bầu minh chủ), gh_thach_minh_chu (võ 200 thách đấu minh chủ NPC), gh_ke_chuong_mon (trưởng lão tranh ngôi chưởng môn).
   Viết lại: gh_dai_hoi (minh chủ chủ trì, chưởng môn làm giám khảo, đối thủ là người thật; thắng thì nổi danh, KHÔNG thành minh chủ), jh_het_tien (tiền thật, không cướp khi đã có phái chính).
   Chặn việc vặt cho minh chủ và chưởng môn (CAO). Người trong phái là người thật ở S.fz, thẻ qua BN_TL.the. */
window.EVF.push(G=>{
const {R,fx,esc}=G;const S=()=>G.S();const N=c=>esc(c.given);
const H=()=>G.gh;const B=v=>Math.round(v*1000);const FM=v=>G.fmtMoney(v);
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const the=(d,f,x)=>window.BN_TL&&window.BN_TL.the&&f&&x&&!x.pc?window.BN_TL.the(d,f,x):null;
const relLine=(f,v)=>`<span class="fx"><span class="${v>0?'up':'down'}">Quan hệ với ${esc(f.n)} ${v>0?'+':''}${v}</span></span>`;
const doiRel=(f,v)=>{f.rel=cl((f.rel||0)+v,-100,100);return relLine(f,v)};
const myDiem=c=>{const sc=H().sectOf(c);return c.vo*0.6+((sc&&sc.pow)||50)*0.8+c.eq*0.2};
const GJ=o=>Object.assign({tags:{},k:'Giang hồ',job:['hiep'],fixed:1},o);
return [
GJ({id:'gh_bau_minh_chu',t:'Họp bầu Võ lâm minh chủ',
 x:(c,d)=>{const L=H().ungVien().filter(x=>x.pc!==c);const sc=H().sectOf(c);if(!L.length||!sc)return 'Hội họp tan trước khi kịp bàn.';const a=L[0];the(d,a.f,a.f.chu);
  return `${esc(d.why||'Ngôi minh chủ bỏ trống')}. Các chưởng môn chính phái hẹn nhau ở ${esc(H().pN(a.s.p))}, bầu minh chủ mới trong số chưởng môn. ${N(c)} là chưởng môn ${esc(sc.n)} nên có một ghế trong hội. Người được nhắc tên nhiều nhất: `+
   L.slice(0,3).map(x=>`${esc(x.n)}, chưởng môn ${esc(x.s.n)}, ${H().voTxt(x.vo)}`).join('; ')+'.'},
 o:(c,d)=>{const L=H().ungVien().filter(x=>x.pc!==c);if(!L.length)return [{l:'Thôi',f:()=>''}];const a=L[0],b=L[1];
  const p=Math.round(cl(40+(myDiem(c)-a.diem)*1.2+((c.fame||0)-500)/60,5,90));
  const out=[{l:'Tự tiến cử mình',r:[{_p:1},p],y:c=>{H().lam(c,'được các chưởng môn bầu');return `Ba ngày bàn bạc, so tài, đa số chưởng môn gật đầu. ${N(c)} nhận lệnh bài minh chủ.`+fx(c,{fame:60,tam:15})},
     n:c=>{H().npcLam(a,'');return `Phần đông chưởng môn nghiêng về ${esc(a.n)}. ${N(c)} chắp tay chúc mừng.`+fx(c,{fame:6,tam:-6})}},
   {l:`Tiến cử ${a.n}`,f:c=>{H().npcLam(a,'');return `${esc(a.n)} thành minh chủ, nhớ ơn người đã đứng ra tiến cử.`+doiRel(a.f,15)+fx(c,{fame:5})}}];
  if(b)out.push({l:`Tiến cử ${b.n}`,f:c=>{const w=Math.random()<0.45?b:a;H().npcLam(w,'');return (w===b?`Lời tiến cử của ${N(c)} nặng ký, ${esc(b.n)} được bầu.`+doiRel(b.f,18):`Hội vẫn chọn ${esc(a.n)}. ${esc(b.n)} cảm cái tình của ${N(c)}.`+doiRel(b.f,8)+doiRel(a.f,-6))+fx(c,{fame:3})}});
  out.push({l:'Cáo bệnh, không dự',f:c=>{H().npcLam(a,'');return `Thiếu một ghế, hội vẫn bầu ${esc(a.n)}. Có người bảo ${esc(H().sectOf(c)?H().sectOf(c).n:'phái')} coi nhẹ võ lâm.`+fx(c,{fame:-3})}});return out}}),
GJ({id:'gh_thach_minh_chu',t:'Thách đấu minh chủ',
 x:(c,d)=>{const i=H().mcInfo();if(!i||!i.x)return 'Minh chủ không còn ở ngôi.';the(d,i.f,i.x);
  return `Võ lực của ${N(c)} đã tới chỗ hiếm người chạm được. Giang hồ bắt đầu so sánh với ${esc(i.n)}, Võ lâm minh chủ, chưởng môn ${esc(i.sc.n)}, ${H().voTxt(i.vo)}. Theo lệ võ lâm, người đủ sức có thể gửi thiếp thách đấu; thắng thì ngôi minh chủ đổi chủ, thua thì mang tiếng ngông cuồng.`},
 o:(c,d)=>{const i=H().mcInfo();if(!i||!i.x)return [{l:'Thôi',f:()=>''}];const p=Math.round(cl(50+(c.vo-i.vo)*1.4,8,92));
  return [{l:`Gửi thiếp thách đấu ${i.n}`,r:[{_p:1},p],y:c=>{const sc=i.sc;H().lam(c,`thắng ${i.n} trong trận thách đấu trước các phái`);if(sc)sc.pow=cl((sc.pow||50)-4,5,100);return `Trận đấu kéo dài từ sáng tới chiều. Chiêu cuối, ${esc(i.n)} lùi ba bước rồi chắp tay nhận thua.`+(i.f?doiRel(i.f,-20):'')+fx(c,{fame:80,tam:20,suc:-R(5,12)})},
    n:c=>`${esc(i.n)} vẫn hơn một bậc. ${N(c)} thua, phải dưỡng thương nhiều tháng.`+fx(c,{fame:-10,tam:-10,suc:-R(15,25)})},
   {l:'Chưa phải lúc',f:c=>'Giữ thiếp lại, đợi ngày khác.'+fx(c,{tam:-1})}]}}),
GJ({id:'gh_ke_chuong_mon',t:'Ngôi chưởng môn',
 x:(c,d)=>{const sc=H().sectOf(c),f=H().fzOf(sc);if(!sc||!f||f.chu.pc)return 'Chuyện ngôi chưởng môn đã yên.';const y=f.duoi.slice().sort((a,b)=>b.st.vo+b.st.tri-a.st.vo-a.st.tri)[0];if(!y)return 'Không ai tranh.';d.ng=y.n;the(d,f,y);
  return `Chưởng môn ${esc(f.chu.n)} của ${esc(sc.n)} ${f.chu.age>=66?'đã '+f.chu.age+' tuổi, muốn truyền ngôi':'định bế quan nhiều năm, muốn sớm định người nối ngôi'}. Trong phái, ${N(c)} và ${esc(y.n)} là hai người được nhắc nhiều nhất. ${esc(y.n)} ${H().voTxt(y.st.vo)}, đệ tử theo không ít.`},
 o:(c,d)=>{const sc=H().sectOf(c),f=H().fzOf(sc);const y=f&&f.duoi.find(z=>z.n===d.ng);if(!sc||!f||!y)return [{l:'Thôi',f:()=>''}];
  const p=Math.round(cl(45+(c.vo-y.st.vo)*1.0+(c.eq-y.st.eq)*0.4+((c.fame||0)-300)/50,8,90));
  const len=(w)=>{const cu=f.chu.n;f.duoi=f.duoi.filter(z=>z!==w);w.bac=0;f.chu=w;sc.boss=w.n;sc.age=w.age;return cu};
  return [{l:'Ra tranh ngôi chưởng môn',r:[{_p:1},p],y:c=>{const cu=f.chu.n;c.flags.ghc='chuongmon';f.chu=H().pcChu(c);sc.boss=f.chu.n;sc.age=f.chu.age;G.log(`${G.nameOf(c)} nối ngôi chưởng môn ${sc.n} từ tay ${cu}.`,'gd');return `${esc(cu)} trao lệnh bài chưởng môn trước toàn phái. ${N(c)} từ nay đứng đầu ${esc(sc.n)}.`+fx(c,{fame:30,tam:12})},
    n:c=>{len(y);return `Các trưởng lão nghiêng về ${esc(y.n)}. ${N(c)} vẫn giữ chức trưởng lão.`+fx(c,{fame:-3,tam:-8})}},
   {l:`Ủng hộ ${y.n}`,f:c=>{len(y);return `${esc(y.n)} lên ngôi, nhớ cái tình của ${N(c)}.`+doiRel(f,10)+fx(c,{fame:4,tam:2})}}]}})
];});
/* viết lại và chặn */
window.EVPATCH=window.EVPATCH||[];
window.EVPATCH.push(function(E,G){
 const {R,fx,esc}=G;const H=()=>G.gh;const N=c=>esc(c.given);const B=v=>Math.round(v*1000);const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const the=(d,f,x)=>window.BN_TL&&window.BN_TL.the&&f&&x&&!x.pc?window.BN_TL.the(d,f,x):null;
 const REP={
  gh_dai_hoi:{id:'gh_dai_hoi',t:'Đại hội anh hùng',tags:{},k:'Giang hồ',job:['hiep'],age:[28,70],pcd:200,cd:24,w:1.1,ms:1,once:1,
   c:c=>c.lv>=2&&!!H()&&!H().isLord(c)&&!!H().mcInfo(),
   x:(c,d)=>{const i=H().mcInfo();const L=H().ungVien().filter(x=>!x.pc&&(!i||x.n!==i.n)).slice(0,3);
     const op=H().ungVien().filter(x=>!x.pc).map(x=>x.f.duoi.find(z=>z.bac===1)?{f:x.f,z:x.f.duoi.find(z=>z.bac===1)}:null).filter(Boolean).sort((a,b)=>b.z.st.vo-a.z.st.vo)[0];
     if(op){d.op=op.z.n;d.opf=op.f.id;the(d,op.f,op.z)}
     return `Võ lâm mở đại hội anh hùng ở ${esc(i&&i.sc?H().pN(i.sc.p):'một đỉnh núi lớn')}. Minh chủ ${esc(i?i.n:'')} chủ trì; ${L.length?'ngồi ghế giám khảo là các chưởng môn '+L.map(x=>esc(x.n)+' ('+esc(x.s.n)+')').join(', '):'các chưởng môn ngồi ghế giám khảo'}. ${N(c)} được nhiều người nhắc tên.${op?` Người được đoán sẽ vào trận cuối là ${esc(op.z.n)}, trưởng lão ${esc(op.f.n)}, ${H().voTxt(op.z.st.vo)}.`:''}`},
   o:(c,d)=>{const f=d.opf&&window.BN_TL?window.BN_TL.lay(d.opf):null;const z=f&&[f.chu].concat(f.duoi).find(x=>x.n===d.op);const ov=z?z.st.vo:140;
     return [{l:'Lên đài so tài',r:[{_p:1},Math.round(cl(45+(c.vo-ov)*1.2,8,90))],y:c=>{const sc=H().sectOf(c);if(sc){sc.pow=cl((sc.pow||50)+3,5,100);c.flags.gh=Math.max(c.flags.gh||0,3)}c.flags.dhNhat=G.S().t;return `${N(c)} thắng tới trận cuối${z?', hạ '+esc(z.n):''}. Các chưởng môn đồng lòng cho ${N(c)} đứng đầu đại hội.`+fx(c,{fame:40,vo:3,tam:12,suc:-R(3,8)})},
       n:c=>`Dừng ở trận cuối${z?' trước '+esc(z.n):''}, nhưng tên tuổi đã lan khắp các phái.`+fx(c,{fame:8,suc:-8,tam:-4})},
      {l:'Chỉ đến xem, kết thân các phái',f:c=>'Không lên đài, nhưng quen thêm nhiều người trong võ lâm.'+fx(c,{fame:5,eq:1,tam:3})},
      {l:'Không dự',f:c=>'Đại hội diễn ra mà không có tên mình.'+fx(c,{tam:-3})}]}},
  jh_het_tien:{id:'jh_het_tien',t:'Túi rỗng',fixed:1,k:'Giang hồ',tags:{},
   x:c=>{const k=H()&&H().cho(c);return `Lộ phí đã cạn. ${k==='co'?`Mấy đêm nay ${N(c)} ngủ gốc cây ngoài trời, bụng đói meo.`:`${N(c)} ngồi trong quán trọ, chủ quán nhìn chằm chằm.`}`},
   o:c=>{const sc=H()&&H().sectOf(c);const out=[{l:'Nhận làm bảo tiêu cho thương đoàn',r:[{vo:1},55],y:c=>'Đi một chuyến, được trả công sòng phẳng.'+fx(c,{purse:B(R(2,5)),vo:1}),n:c=>'Gặp cướp, thương đoàn tan, không được đồng nào.'+fx(c,{suc:-12})}];
    if(sc&&(c.flags.gh||0)>=1)out.push({l:`Về núi xin ${sc.n} ứng trước`,f:c=>{c.flags.ghDue=(c.flags.ghDue||0)+1;return 'Sư môn cho ứng, nhưng ghi sổ: phải gánh thêm việc phái.'+fx(c,{purse:B(2),tam:-3})}});
    if(!sc||sc.al==='ta')out.push({l:'Cướp của nhà giàu bất nhân',r:[{vo:1,tri:0.4},60],y:c=>'Một đêm thành nghĩa tặc.'+fx(c,{purse:B(R(3,8)),fame:R(5,10)}),n:c=>'Bị quan binh truy nã.'+fx(c,{fame:-20,suc:-15})});
    out.push({l:'Viết thư về nhà xin tiền',f:c=>{const v=Math.min(Math.max(0,G.money()),B(3));return v?`Nhà gửi lên ${FM(v)}.`+fx(c,{money:-v,purse:v}):'Nhà cũng chẳng còn gì.'+fx(c,{tam:-8})}});
    out.push({l:'Về nhà',f:c=>{c.away=null;c.job='none';c.lv=0;c.purse=Math.max(0,c.purse||0);G.enqueue('job',c.id);return 'Phủi áo về quê.'+fx(c,{tam:-4})}});return out}}
 };
 const FM=v=>G.fmtMoney(v);
 /* việc vặt, việc của người dưới: minh chủ và chưởng môn không gặp (chủ dự án: "minh chủ phải có phong thái minh chủ") */
 const CAO=['tp_nhiem_vu','tp_chien_phi','tp_tranh_chuc','tp_xuong_nui','tp_mon_quy','tp_phan_do','tp_truyen_cong','tp_chon_cong_phu','tp_khai_son','gh_bon_phan','gh_ti_vo','gh_len_de_tu','gh_phong_chuc','gh_len_truong_lao','gh_nhap_mon',
  'gh_moi_ket_giao','gh_hoi_dinh_ky','gh_su_phu_bien','gh_truy_sat','jh_tieu_dao','jh_hac_dao','jh_dau_vo','jh_cuu_nguoi','hk_diet_cuop','n633_hiep_quan','n633_hiep_no','n633_hiep_no2','n633_hiep_an','jh_het_tien'];
 const out=E.map(e=>REP[e.id]||e);
 out.forEach(e=>{if(CAO.includes(e.id)){const oc=e.c;e.c=function(c,d){return !(G.gh&&G.gh.cao(c))&&(!oc||oc.call(this,c,d))}}
   if(e.id==='gh_minh_chu_viec')e.c=c=>!!(G.gh&&G.gh.isLord(c));
   if(e.id==='gj_29'){const oc=e.c;e.c=function(c,d){return !!(G.gh&&G.gh.sectOf(c))&&(c.flags.gh||0)>=1&&(!oc||oc.call(this,c,d))}} /* giỗ tổ chỉ cho người đã nhập phái */});
 return out});
