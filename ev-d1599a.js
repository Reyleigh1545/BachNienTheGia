/* Bách Niên Thế Gia · 7.0.0-d.1.5.99 · ĐỒNG MÔN LÀ NGƯỜI THẬT (chủ dự án 9/12, Tin 42 mục 4: đệ tử phái "làm người thật"; sổ đệ tử ở world-phai.js).
   wph_dong_mon   người nhà trong phái có một đồng môn thật cùng bậc: kết giao, so tài, hay tố việc lười biếng; võ và quan hệ của đồng môn đổi thật trong sổ phái.
   wph_tu_tran    phái nhà mình giao tranh, một đồng môn thật vừa tử trận: lo hậu sự, đi báo thù, hay để tang.
   wph_phan_mon   kẻ phản môn thật của phái: người nhà nhận lệnh truy bắt, tha, hay báo lên.
   wph_mon_do     người nhà là chưởng môn hay trưởng lão: một đệ tử ngoại môn thật tư chất cao lọt vào mắt: nâng lên, thử thách, để tự lên. */
window.EVF.push(G=>{
const {R,fx,esc}=G;const S=()=>G.S();const N=c=>esc(c.given);const W=()=>G.wphai||window.BN_WPHAI;const H=()=>G.gh;
const tra=(ten,v)=>`<span class="fx"><span class="${v>=0?'up':'down'}">${ten} ${v>=0?'+':'−'}${Math.abs(v)}</span></span>`;
const sc=c=>H()&&H().sectOf?H().sectOf(c):null;const trong=c=>!!c.away&&c.job==='hiep'&&(c.flags.gh||0)>=1&&!!sc(c)&&!!W();
const rel=(n,v,why)=>{if(!n)return {};try{if(Math.abs(v)>=10&&G.qtvNho)G.qtvNho(n,v)}catch(e){} /* d.1.5.118: ghi việc ghế vào NPC để hộp ơn oán nhắc đúng việc cũ */try{if(v>=10&&G.tie.on)G.tie.on(n,Math.round(v/4));if(v<=-10&&G.tie.oan)G.tie.oan(n,Math.round(-v/2))}catch(e){}return {qh:G.tie.rel(n,v,why)}};
const F=(...a)=>Object.assign({},...a);
const dt=(c,d)=>{const s=sc(c);return s&&d.dt!=null?W().lay(s,d.dt):null};
const voD=(c,d,v)=>{const s=sc(c);if(!s||!d||!v)return '';W().sua(s,d.i,{dv:v});return tra('Võ của '+d.n,v)};
return [
{id:'wph_dong_mon',t:'Đồng môn',tags:{},k:'Giang hồ',job:['hiep'],age:[14,60],cd:30,w:1.2,
 c:c=>trong(c)&&!(H().isChuong&&H().isChuong(c)),
 x:(c,d)=>{const r=W().dongMon(c,1);if(!r)return '';d.dt=r.d.i;const n=W().toNpc(r.sc,r.d,c,'đồng môn');if(n)d.npc=n.id;
  return `Trong ${esc(r.sc.n)}, ${esc(r.d.n)} (${W().bacTxt(r.d.k)}, ${r.d.tuoi} tuổi, quê ${esc((window.D.PROV[r.d.q]||{}).n||'')}) tập cùng sân với ${N(c)} đã mấy mùa. Hai người ${r.d.v>(c.vo||50)+8?'kém nhau một bậc, người kia hơn':r.d.v<(c.vo||50)-8?'kém nhau một bậc, mình hơn':'ngang tay nhau'}.`},
 o:(c,d)=>{const n=d.npc&&G.tie.get(d.npc);const D=dt(c,d);const ov=D?D.v:60;return [
  {l:'Kết làm huynh đệ, luyện chung mỗi sáng',f:cc=>'Có người đỡ đòn, có người chỉ chỗ hở.'+voD(cc,dt(cc,d),1)+fx(cc,F({vo:1,tam:4},rel(n,18,'kết giao đồng môn')))},
  {l:'Xin so tài trước mặt sư phụ',r:[{_p:1},Math.round(Math.max(10,Math.min(90,50+((c.vo||50)-ov)*1.2)))],y:cc=>'Thắng một chiêu. Sư phụ gật đầu.'+fx(cc,F({fame:4,vo:1},rel(n,-6,'thua so tài'))),n:cc=>'Thua, về sửa thế đứng cả tháng.'+voD(cc,dt(cc,d),1)+fx(cc,F({tam:-3,vo:1},rel(n,4,'thắng so tài')))},
  {l:'Báo sư phụ chuyện người ấy hay trốn tập',ax:{rong:-2},f:cc=>'Người ấy bị phạt gánh nước một tháng, nhìn mình không như trước.'+voD(cc,dt(cc,d),-1)+fx(cc,F({fame:1},rel(n,-18,'bị tố trốn tập')))}]}},
{id:'wph_tu_tran',t:'Đồng môn tử trận',tags:{},k:'Giang hồ',job:['hiep'],age:[14,70],cd:24,w:3,
 c:c=>{if(!trong(c))return false;const s=sc(c);const w=S().wphai;return !!(w&&(w.tu||[]).some(z=>z.sc===s.id&&S().t-z.t<=12&&!(c.flags.wphTu||[]).includes(z.n)))},
 x:(c,d)=>{const s=sc(c);const z=S().wphai.tu.find(z=>z.sc===s.id&&S().t-z.t<=12&&!(c.flags.wphTu||[]).includes(z.n));d.ten=z.n;d.k=z.k;c.flags.wphTu=(c.flags.wphTu||[]).concat(z.n).slice(-12);
  const W0=S().wr.gwar;const dich=W0?(S().wr.sects.find(x=>x.id===(W0.a===s.id?W0.b:W0.a))||{}).n:'';
  return `${esc(z.n)}, ${W().bacTxt(z.k)} của ${esc(s.n)}, ngã xuống trong trận với ${esc(dich||'phái địch')}. Xác đưa về núi đêm qua.`},
 o:(c,d)=>{const s=sc(c);return [
  {l:'Bỏ tiền túi lo hậu sự, gửi tiền về quê người ấy',f:cc=>{const v=Math.min(Math.max(0,cc.purse||0),G.mm(2));return 'Đồng môn nhìn mình khác hẳn.'+fx(cc,{purse:-v,fame:5,tam:-2})}},
  {l:'Xin ra tiền tuyến báo thù',ax:{gan:2},r:[{vo:1},70],y:cc=>{const W0=S().wr.gwar;if(W0){if(W0.a===s.id)W0.da=(W0.da||0)+3;else W0.db=(W0.db||0)+3}return 'Chém được kẻ đã ra tay. Phái thêm một trận thắng.'+tra('Thế trận của '+s.n,3)+fx(cc,{fame:10,vo:1,suc:-R(4,10)})},n:cc=>'Bị thương nặng, khiêng về.'+fx(cc,{suc:-R(12,22),tam:-5})},
  {l:'Để tang trăm ngày, tập một mình',f:cc=>'Sân tập vắng hơn.'+fx(cc,{tam:-4,vo:1})}]}},
{id:'wph_phan_mon',t:'Kẻ phản môn',tags:{},k:'Giang hồ',job:['hiep'],age:[18,65],cd:36,w:1.5,
 c:c=>{if(!trong(c)||(c.flags.gh||0)<2)return false;const s=sc(c);const w=S().wphai;return !!(w&&(w.phan||[]).some(z=>z.sc===s.id&&S().t-z.t<=36&&!z.xong))},
 x:(c,d)=>{const s=sc(c);const z=S().wphai.phan.find(z=>z.sc===s.id&&S().t-z.t<=36&&!z.xong);d.ten=z.n;d.pv=z.v;d.pt=z.t;
  const n=G.tie.ensure(c,{key:'phan:'+s.id+':'+z.n,name:z.n,g:z.g==='nu'?'nu':'nam',age:Math.max(18,Math.floor((S().t-(z.b||S().t-30*12))/12)),tier:2,main:'vo',noHouse:1,st:{vo:z.v},vai:'quen',nghe:'kẻ phản môn của '+s.n,why:'phản môn'});if(n)d.npc=n.id;
  return `${esc(z.n)} bỏ ${esc(s.n)}, mang theo mấy trang bí kíp, nghe đâu nhập bọn cướp quanh núi. Chưởng môn giao cho ${N(c)} đi tìm.`},
 o:(c,d)=>{const s=sc(c);const n=d.npc&&G.tie.get(d.npc);const z=()=>S().wphai.phan.find(x=>x.sc===s.id&&x.n===d.ten&&x.t===d.pt);const xong=()=>{const q=z();if(q)q.xong=1};return [
  {l:'Truy tới cùng, bắt về núi',r:[{_p:1},Math.round(Math.max(10,Math.min(90,50+((c.vo||50)-(d.pv||70))*1.2)))],y:cc=>{xong();s.pow=Math.min(100,(s.pow||50)+2);return 'Bắt được, thu lại bí kíp. Phái xử theo môn quy.'+tra('Sức '+s.n,2)+fx(cc,F({fame:12,vo:1},rel(n,-25,'bị bắt về')))},n:cc=>'Hắn thoát, còn để lại một vết chém.'+fx(cc,F({suc:-R(8,16),tam:-4},rel(n,-8,'bị truy đuổi')))},
  {l:'Gặp riêng, khuyên hắn trả bí kíp rồi đi',r:[{eq:1},60],y:cc=>{xong();return 'Hắn đặt bí kíp xuống, bỏ đi không ngoảnh lại.'+fx(cc,F({fame:4},rel(n,15,'được tha')))},n:cc=>'Hắn cười, quay lưng đi mất.'+fx(cc,F({tam:-3},rel(n,-4,'không nghe khuyên')))},
  {l:'Báo là không tìm ra',ax:{tiet:-2},f:cc=>{xong();return 'Chưởng môn nhìn mình rất lâu.'+fx(cc,F({fame:-4},rel(n,8,'được làm ngơ')))}}]}},
{id:'wph_mon_do',t:'Mầm tốt trong phái',tags:{},k:'Giang hồ',job:['hiep'],age:[25,80],cd:48,w:1.2,
 c:c=>{if(!trong(c))return false;const H0=H();const cm=(H0.isChuong&&H0.isChuong(c))||(c.flags.gh||0)>=3;return cm&&W().loc(sc(c),d=>d.k===3&&d.p>=85&&d.tuoi<=20).length>0},
 x:(c,d)=>{const s=sc(c);const L=W().loc(s,z=>z.k===3&&z.p>=85&&z.tuoi<=20);const z=L.sort((a,b)=>b.p-a.p)[0];d.dt=z.i;const n=W().toNpc(s,z,c,'đệ tử ngoại môn được để mắt','mon_sinh');if(n)d.npc=n.id;
  return `Đi qua sân ngoại môn, ${N(c)} để ý ${esc(z.n)}, ${z.tuoi} tuổi, quê ${esc((window.D.PROV[z.q]||{}).n||'')}: học một lần là nhớ thế, đứng tấn cả buổi không run.`},
 o:(c,d)=>{const s=sc(c);const n=d.npc&&G.tie.get(d.npc);const D=()=>dt(c,d);return [
  {l:'Nâng thẳng lên nội môn, tự tay chỉ dạy',f:cc=>{const z=D();if(z)W().sua(s,z.i,{k:2,dv:5});return 'Ngoại môn xì xào, nhưng đứa trẻ tiến bộ thấy rõ.'+(z?tra('Võ của '+z.n,5):'')+fx(cc,F({tam:3,suc:-2},rel(n,20,'được nâng lên nội môn')))}},
  {l:'Thử thách một năm rồi mới nhận',r:[{_g:1,eq:0.5,vo:0.5},60],y:cc=>{const z=D();if(z)W().sua(s,z.i,{k:2,dv:3});return 'Đứa trẻ qua thử thách, vào nội môn đường hoàng.'+(z?tra('Võ của '+z.n,3):'')+fx(cc,F({fame:3},rel(n,12,'qua thử thách')))},n:cc=>'Đứa trẻ nản, xin về quê.'+(()=>{const z=D();if(z)W().sua(s,z.i,{bo:1});return ''})()+fx(cc,F({tam:-3},rel(n,-10,'bị thử quá sức')))},
  {l:'Để tự lên như mọi người',f:cc=>'Đứa trẻ vẫn tập ở sân ngoài.'+fx(cc,F({tam:0},rel(n,-2,'không được để mắt')))}]}}
];});
