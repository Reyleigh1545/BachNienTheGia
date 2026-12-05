/* Bách Niên Thế Gia · 7.0.0-d.1.5.86 · NHÀ MÌNH TRONG THẾ GIỚI CÓ KINH TẾ THẬT (chủ dự án 4/12, Tin 11 đến 13; mô hình ở engine-tg.js).
   Sự kiện chỉ xếp hàng khi mô hình thế giới thật sự có chuyện ở khu nhà đang ở (BN_TGEV gọi cuối vòng năm tháng 10):
   tg_doi_kem (khu đói, nhà từ Tiểu hộ khá giả: phát chẩn, góp với các nhà, đóng cửa giữ của), tg_doi_ngheo (khu đói, nhà nghèo: thắt lưng, xin chẩn, bán đồ, đi làm thuê),
   tg_dap_de (thủy lợi hỏng sau lũ, bão hay lâu năm: góp tiền, góp công, đứng ngoài), tg_dich_khu (dịch trong khu: đóng cửa, phát thuốc, mặc kệ),
   tg_dan_loan (dân đói tụ thành giặc ngay khu nhà hoặc khu kề: góp tiền cho quan đi dẹp, thuê người canh, phát gạo dụ hàng, mặc kệ).
   Lựa chọn đổi thật số liệu khu (kho, thủy lợi, dịch, lòng dân) và sức ổ giặc trong sổ thế lực. Mỗi chuyện cách nhau ít nhất 3 đến 4 năm. */
window.EVF.push(G=>{
const {R,fx,esc,chance}=G;const S=()=>G.S();const m=v=>G.mm(v);const FM=v=>G.fmtMoney(v);const N=c=>esc(c.given);
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));const KT=()=>G.kt;const X=()=>{const s=S();return s&&s.kt&&s.loc?s.kt.k[s.loc.p]:null};
const tenP=p=>window.D.PROV[p]?window.D.PROV[p].n:p;const noi=()=>{const t=S().loc?S().loc.t:0;return t===2?'trong thành':t===1?'quanh trấn':'trong làng'};
const tra=(t,v)=>`<span class="fx"><span class="${v>0?'up':'down'}">${t} ${v>0?'+':''}${v}</span></span>`;
const doiKhu=(k,v,ten)=>{const x=X();if(!x||!v)return '';x[k]=cl(Math.round((x[k]+v)*10)/10,0,100);return tra(ten,v)};
const thach=v=>{const x=X();if(!x||!v)return '';x.kho+=v;return `<span class="fx"><span class="up">Lương trong khu +${v.toLocaleString('vi-VN')} thạch</span></span>`};
const giaThach=()=>{const p=S().loc.p;return Math.round(600*(G._v63&&G._v63.locP?G._v63.locP(p,'lua'):1))};
const quan=()=>{const lo=G.localOfficer?G.localOfficer('trihuyen'):null;return lo&&lo.np?lo:null};
const E=o=>Object.assign({tags:{},k:'Thế giới',fixed:1,age:[16,99]},o);
const giac=d=>{const T=window.BN_TL;return T&&d&&d.f?T.lay(d.f):null};
return [
E({id:'tg_doi_kem',t:'Đói kém trong vùng',
 x:(c,d)=>{const x=X();d.gia=giaThach();return `Năm nay ${tenP(S().loc.p)} ${x&&x.mua<0.88?'mất mùa':'lương cạn'}, ${noi()} nhiều nhà đã ăn cháo độn rau. Giá gạo ngoài chợ lên ${FM(d.gia)} một thạch. Người đói kéo tới trước cổng nhà ${N(c)}${x&&x.cuu?', dù quan trên đã mở kho phát chẩn mà không đủ':''}.`},
 o:(c,d)=>{const lon=m(30),vua=m(10);return [
  {l:`Mở kho nhà phát chẩn (${FM(lon)})`,c:()=>G.money()>=lon,f:cc=>{const t=Math.max(1,Math.round(lon/d.gia));return `Ba ngày liền nồi cháo không tắt lửa. Người trong vùng nhắc tên nhà ${N(cc)}.`+thach(t)+doiKhu('long',G.tierIdx()>=4?2:1,'Lòng dân trong khu')+fx(cc,{money:-lon,fame:6,cfame:3,tam:3})}},
  {l:`Góp với các nhà trong vùng (${FM(vua)})`,c:()=>G.money()>=vua,f:cc=>{const t=Math.max(1,Math.round(vua*2.5/d.gia));return `Mấy nhà khá giả cùng góp, mỗi nhà một ít, dựng lều phát cháo ở đầu ${S().loc.t===0?'làng':'phố'}.`+thach(t)+fx(cc,{money:-vua,fame:2,cfame:1})}},
  {l:'Đóng cổng giữ của',f:cc=>{const mat=chance(0.3);return (mat?'Đêm thứ ba, kẻ đói trèo tường lấy mất mấy bao thóc.':'Cổng đóng then cài. Người ngoài nói nhà giàu mà bủn xỉn.')+fx(cc,mat?{money:-m(6),fame:-4,cfame:-2}:{fame:-4,cfame:-2})}}]}}),
E({id:'tg_doi_ngheo',t:'Năm đói',
 x:(c,d)=>{d.gia=giaThach();return `${tenP(S().loc.p)} đói kém. Gạo ngoài chợ ${FM(d.gia)} một thạch, nhà ${N(c)} không đủ ăn tới mùa sau.${X()&&X().cuu?' Nghe nói quan trên mở kho phát chẩn ở huyện.':''}`},
 o:(c,d)=>{const nha=G.alive().filter(p=>G.inClan(p)&&p.hh===c.hh&&!p.away);const L=[
  {l:'Thắt lưng buộc bụng, ăn độn qua ngày',f:cc=>{const khac=nha.filter(p=>p!==cc);khac.forEach(p=>{G.addStat(p,'suc',-2);p.tam=cl((p.tam||50)-3,0,100)});return 'Cả nhà ăn cháo loãng độn khoai sắn suốt mấy tháng.'+(khac.length?tra('Sức khỏe '+khac.length+' người khác trong nhà',-2)+tra('Tâm trạng '+khac.length+' người khác trong nhà',-3):'')+fx(cc,{suc:-2,tam:-3})}},
  {l:'Bán bớt đồ đạc lấy gạo',f:cc=>'Chiếc rương, mấy tấm vải cất đáy hòm đổi được ít gạo.'+fx(cc,{money:m(4),tam:-4})},
  {l:'Lên trấn làm thuê kiếm gạo',c:()=>c.suc>=40&&G.age(c)<=55,f:cc=>{const ok=chance(0.6);return (ok?'Khuân vác ở bến mấy tháng, đủ tiền mua gạo.':'Người đói đổ lên trấn đông quá, việc chẳng còn mấy.')+fx(cc,ok?{money:m(5),suc:-4}:{money:m(1),suc:-5,tam:-4})}}];
  if(X()&&X().cuu)L.unshift({l:'Lên huyện xin gạo phát chẩn',f:cc=>{const ok=chance(0.7);return (ok?'Đứng xếp hàng cả ngày, nhận được mấy đấu gạo.':'Tới nơi thì kho đã phát hết.')+fx(cc,ok?{money:m(3),tam:-1}:{tam:-4,suc:-1})}});return L}}),
E({id:'tg_dap_de',t:'Đê điều hư hỏng',
 x:(c,d)=>{const lo=quan();let ai='Quan huyện';if(lo){const n=G.tie.adopt(lo.np,{vai:['quan'],nghe:'Tri huyện sở tại',tier:4,liem:lo.st.liem,key:'off:'+lo.key,why:'lo đắp đê'});d.npc=n.id;ai=esc(n.n)+', Tri huyện sở tại,'}
  return `${d.lu?'Sau trận nước vừa rồi':'Nhiều năm không ai tu sửa'}, đê và mương máng quanh ${tenP(S().loc.p)} sạt lở nhiều chỗ, ruộng trũng mùa tới khó cấy. ${ai} cho người đi từng nhà vận động góp tiền, góp công đắp lại.`},
 o:(c,d)=>{const tien=m(20);const kh=G.alive().filter(p=>G.inClan(p)&&!p.away&&G.age(p)>=18&&G.age(p)<=50&&p.suc>=50&&p.hh===c.hh);const L=[];
  if(G.tierIdx()>=2)L.push({l:`Góp tiền đắp đê (${FM(tien)})`,c:()=>G.money()>=tien,f:cc=>'Có tiền thuê thêm phu, đê đắp xong trước mùa nước.'+doiKhu('thuy',G.tierIdx()>=4?6:3,'Thủy lợi trong khu')+fx(cc,{money:-tien,fame:4,cfame:2})});
  if(kh.length)L.push({l:`Cho ${kh[0].given} đi góp công`,f:cc=>{G.addStat(kh[0],'suc',-3);return `${N(kh[0])} gánh đất suốt tháng, về đen nhẻm.`+doiKhu('thuy',2,'Thủy lợi trong khu')+tra('Sức khỏe của '+N(kh[0]),-3)+fx(cc,{fame:2})}});
  L.push({l:'Đứng ngoài',f:cc=>'Nhà không góp gì. Có người bàn ra tán vào.'+fx(cc,{fame:-2})});return L}}),
E({id:'tg_dich_khu',t:'Dịch trong vùng',
 x:(c,d)=>`Dịch lan ${noi()} ${tenP(S().loc.p)}. Mỗi ngày lại nghe tiếng khóc ở vài nhà, chợ búa vắng tanh.`,
 o:(c,d)=>{const thuoc=m(15);const y=G.alive().find(p=>G.inClan(p)&&!p.away&&p.job==='y'&&G.age(p)>=16);const L=[
  {l:'Đóng cửa, không cho ai ra vào',f:cc=>{S().epiRisk=Math.max(0,(S().epiRisk||0)*0.5);return 'Cả nhà ở rịt trong nhà, mua bán nhờ qua cổng.'+tra('Nguy cơ nhiễm dịch',-50)+fx(cc,{tam:-4})}},
  {l:`Bỏ tiền mời thầy thuốc phát thuốc (${FM(thuoc)})`,c:()=>G.money()>=thuoc,f:cc=>{const x=X();if(x)x.dich=Math.max(0,x.dich-3);return 'Nồi thuốc sắc đặt ở đầu ngõ, ai cũng được múc.'+tra('Dịch trong khu bớt (tháng)',-3)+doiKhu('long',1,'Lòng dân trong khu')+fx(cc,{money:-thuoc,fame:5,cfame:2})}}];
  if(y)L.splice(1,0,{l:`${y.given} đi chữa cho xóm`,f:cc=>{const x=X();if(x)x.dich=Math.max(0,x.dich-2);const lay=chance(0.25);if(lay)G.addStat(y,'suc',-12);return `${N(y)} đi từng nhà bắt mạch, kê đơn.`+(lay?` Rồi chính ${N(y)} cũng sốt mấy ngày.`+tra('Sức khỏe của '+N(y),-12):'')+tra('Dịch trong khu bớt (tháng)',-2)+fx(y,{fame:6,m:2})}});
  L.push({l:'Sống như thường',f:cc=>{S().epiRisk=Math.min(1,(S().epiRisk||0)+0.2);return 'Ngày nào việc nấy.'+tra('Nguy cơ nhiễm dịch',20)}});return L}}),
E({id:'tg_dan_loan',t:'Dân đói nổi loạn',
 x:(c,d)=>{const f=giac(d);if(!f||f.chet)return 'Toán người ấy đã tan.';if(window.BN_TL.the)window.BN_TL.the(d,f,f.chu);
  return `Dân đói ở ${tenP(f.p)} tụ lại thành ${esc(f.n)}, cầm đầu là ${esc(f.chu.n)}. Chúng cướp kho thóc, đốt nhà kẻ giàu${f.p===S().loc.p?', ngay '+noi()+' nhà mình':', cách nhà không xa'}.`},
 o:(c,d)=>{const f=giac(d);if(!f||f.chet)return [{l:'Thôi',f:()=>''}];const gop=m(20),canh=m(8),gao=m(12);const L=[
  {l:`Góp tiền cho quan quân đi dẹp (${FM(gop)})`,c:()=>G.money()>=gop,f:cc=>{const v=R(8,16);f.pow=cl(f.pow-v,0,100);return 'Quan quân có thêm lương, đánh tan mấy ổ.'+tra('Sức của '+f.n,-v)+fx(cc,{money:-gop,fame:2})}},
  {l:`Thuê người canh nhà (${FM(canh)})`,c:()=>G.money()>=canh,f:cc=>'Mấy tay khỏe mạnh thay nhau canh cổng đêm ngày. Nhà yên.'+fx(cc,{money:-canh})},
  {l:`Phát gạo, khuyên họ về quê làm ăn (${FM(gao)})`,c:()=>G.money()>=gao,f:cc=>{const ok=chance(0.5);const v=ok?R(10,20):R(2,5);f.pow=cl(f.pow-v,0,100);f.rel=cl((f.rel||0)+(ok?20:8),-100,100);return (ok?'Nhiều người cầm gạo rồi lặng lẽ bỏ về.':'Kẻ cầm đầu nhận gạo mà chẳng giải tán.')+tra('Sức của '+f.n,-v)+tra('Quan hệ với '+f.n,ok?20:8)+fx(cc,{money:-gao,fame:3})}},
  {l:'Mặc kệ, đóng cổng',f:cc=>{const bi=chance(f.pow/150);return bi?'Một đêm chúng kéo tới, phá cổng lấy của.'+fx(cc,{money:-m(10),tam:-6}):'Chúng chưa động tới nhà mình.'}}];return L}})
];
});
/* xếp chuyện theo tình hình khu nhà sau vòng năm của engine-tg.js */
window.BN_TGEV=function(kt,tin){const G=window.BNTG;const s=G.S();if(!s||s.over||!s.loc||s.journey)return;const x=kt.k[s.loc.p];if(!x)return;
  const ai=()=>{const h=G.P?G.P(s.head):null;if(h&&h.dead==null&&!h.away)return h;return G.alive().filter(p=>G.inClan(p)&&!p.away&&G.age(p)>=18).sort((a,b)=>G.age(b)-G.age(a))[0]||null};
  s.tgcd=s.tgcd||{};const ok=(k,nam)=>(s.tgcd[k]||-1e9)<=s.t-nam*12;const goi=(k,data,nam)=>{const c=ai();if(!c)return false;s.tgcd[k]=s.t;G.enqueue('ev',c.id,{ev:k,data:data||{}});return true};
  if(x.doi>0.06){const k=G.tierIdx()>=2?'tg_doi_kem':'tg_doi_ngheo';if(ok('doi',3)&&goi(k,{},3)){s.tgcd.doi=s.t;return}}
  if(x.dich>0&&ok('tg_dich_khu',4)&&goi('tg_dich_khu',{},4))return;
  const loan=tin.find(t=>t.loan&&(t.p===s.loc.p||(G.kt.ke(s.loc.p)||[]).includes(t.p)));if(loan&&ok('tg_dan_loan',3)&&goi('tg_dan_loan',{f:loan.loan},3))return;
  if(x.thuy<55&&ok('tg_dap_de',6)&&s.loc.t!==2)goi('tg_dap_de',{lu:!!x._lu},6)};
