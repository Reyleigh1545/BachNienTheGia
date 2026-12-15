/* Bách Niên Thế Gia · 7.0.0-d.1.5.129 · MỎI MỆT CHIẾN TRANH: VIỆC CỦA NGƯỜI NHÀ (world-moi.js hẹn).
   mm_dan_oan: gia chủ; nước nhà đánh lâu, dân trong khu oán. Phát gạo cho nhà có người tử trận, khuyên dân giữ phép, cùng bô lão làm đơn xin bãi binh, hay đóng cửa lo việc nhà. Lòng dân, trật tự khu đổi thật.
   mm_dao_ngu: người nhà đi lính bậc thấp; đồng đội thật rủ trốn về. Trốn (có thể bị bắt), ở lại, hay báo thượng quan.
   mm_trieu_nghi: quan văn từ Ngũ phẩm ở kinh; triều nghị đánh tiếp hay giảng hòa. Chủ hòa thành thì 6 tháng sau dễ giảng hòa (w.epHoa); chủ chiến thì dân nước nhà bớt mỏi một ít nhờ khí thế. */
window.EVF=window.EVF||[];
window.EVF.push(G=>{
const {fx,esc,R}=G;const S=()=>G.S();const m=v=>G.mm(v);const FM=v=>G.fmtMoney(v);const N=c=>esc(c.given);
const MO=()=>window.BN_MOI;
const tra=(ten,txt,tot)=>`<span class="fx"><span class="${tot?'up':'down'}">${ten} ${txt}</span></span>`;
const war=d=>{const M=MO();if(!M||!d)return null;return (S().w.wars||[]).find(w=>w.id===d.w)||null};
const khu=()=>{const s=S();return s.kt&&s.kt.k&&s.kt.k[s.loc.p]};
const doiKhu=(k,v,ten)=>{const x=khu();if(!x||!v)return '';x[k]=Math.max(0,Math.min(100,(x[k]||0)+v));return tra(ten+' trong vùng',v>0?'tăng':'giảm',v>0)};
const thang=w=>{const n=MO().thangDanh(w);return n>=24?Math.round(n/12)+' năm':n+' tháng'};
const rel=(n,v,c)=>{if(n&&G.tie)G.tie.rel(n,v,c)};
/* đồng đội đã có, không tạo mới (G.dt.dongDoi tự tạo khi thiếu, không dùng trong điều kiện) */
const ddCo=c=>{const D=c.flags&&c.flags.doi;return D&&G.tie?(D.dd||[]).map(id=>G.tie.get(id)).filter(n=>n&&n.ok!==0):[]};
const quanNha=()=>G.alive().filter(p=>G.inClan(p)&&p.job==='quan'&&p.seat);
return [
{id:'mm_dan_oan',t:'Dân oán chiến tranh',k:'Thời thế',fixed:1,the:1,tags:{},
 c:(c,d)=>!!war(d)&&c.id===S().head&&MO().moi(d.n)>=40,
 x:(c,d)=>{const w=war(d);if(!w)return 'Chiến sự đã yên.';const dn=MO().dich(w,d.n);return `${esc(MO().tenN(d.n))} đánh ${esc(MO().tenN(dn))} đã ${thang(w)}, ${MO().ta(d.n)}. Quanh nhà, mấy nhà vừa nhận tin con chết trận; người ta tụ ở đầu ngõ bàn tán, rồi nhìn sang nhà ${N(c)} xem nhà mình nói gì.`},
 o:(c,d)=>{if(!war(d))return [{l:'Thôi',f:()=>''}];const v=m(10);return [
  {l:`Mở kho phát gạo cho nhà có người tử trận (${FM(v)})`,c:()=>G.money()>=v,f:cc=>'Bao gạo chất đầy sân, mấy bà mẹ mất con khóc mà lạy tạ.'+doiKhu('long',4,'Lòng dân')+fx(cc,{quy:-v,cfame:3,fame:3,tam:2})},
  {l:'Đứng ra khuyên dân nhẫn nhịn, giữ phép nước',r:[{khau:0.6,eq:0.6},55],
   y:cc=>'Lời lẽ phải chăng, đám đông tản dần, không ai kéo lên huyện.'+doiKhu('trat',3,'Trật tự')+fx(cc,{fame:2}),
   n:cc=>'Có người chửi thẳng mặt: "Nhà ông có ai đi lính đâu mà khuyên!"'+fx(cc,{fame:-3,tam:-3})},
  {l:'Cùng các bô lão làm đơn xin quan trên tâu bãi binh',f:cc=>{const Q=quanNha();const t='Lá đơn có mấy chục dấu điểm chỉ, gửi lên huyện.'+doiKhu('long',2,'Lòng dân')+fx(cc,{fame:4});
    if(Q.length)return t+' Trong triều có người để ý nhà mình đứng tên đơn.'+Q.map(q=>fx(q,{risk:4})).join('');return t+' Nha môn gọi lên hỏi mấy buổi.'+fx(cc,{tam:-4})}},
  {l:'Đóng cửa lo việc nhà',f:cc=>'Cổng nhà đóng im. Người trong ngõ xì xào nhà mình giàu mà lạnh.'+fx(cc,{cfame:-2,tam:-1})}]}},
{id:'mm_dao_ngu',t:'Đồng đội rủ trốn',k:'Quân ngũ',job:['quan_ngu'],fixed:1,tags:{},
 c:(c,d)=>!!war(d)&&c.job==='quan_ngu'&&!!(G.dt&&G.dt.linh(c))&&ddCo(c).length>0,
 x:(c,d)=>{const w=war(d);if(!w)return 'Chiến sự đã yên.';const n=(d.npc&&G.tie.get(d.npc))||ddCo(c)[0];if(!n)return 'Doanh trại yên ắng.';d.npc=n.id;return `Đánh ${esc(MO().tenN(MO().dich(w,d.n)))} đã ${thang(w)}, lương nợ mấy tháng, trong doanh ${MO().ta(d.n)}. Đêm ấy ${esc(n.n)} kéo ${N(c)} ra sau trại, thì thầm: "Mấy anh em cùng quê định trốn về. Đi cùng không?"`},
 o:(c,d)=>{const n=(d.npc&&G.tie.get(d.npc))||ddCo(c)[0];if(!n||!war(d))return [{l:'Thôi',f:()=>''}];return [
  {l:'Trốn về cùng đồng đội',f:cc=>{rel(n,10,cc);if(Math.random()<0.6){MO().daoNgu(cc);return 'Ba đêm lội rừng, cả toán về tới quê. Từ nay sống lén lút, ai hỏi cũng chỉ nói đã giải ngũ.'+fx(cc,{fame:-6,tam:6})}
    return 'Mới ra khỏi trại đã bị lính tuần bắt lại. Mỗi người ba mươi trượng trước cả doanh.'+fx(cc,{suc:-R(8,15),tam:-8,fame:-3})}},
  {l:'Ở lại, giữ quân kỷ',f:cc=>{rel(n,-8,cc);return `${esc(n.n)} lặng lẽ bỏ đi một mình. Sáng ra trong lều trống một chỗ.`+fx(cc,{merit:R(3,6),tam:-6})}},
  {l:'Báo với thượng quan',f:cc=>{rel(n,-40,cc);ddCo(cc).forEach(z=>z!==n&&rel(z,-10,cc));return 'Toán định trốn bị bắt ngay trong đêm. Thượng quan khen, nhưng anh em trong lều không ai nói với mình nữa.'+fx(cc,{merit:R(6,10),fame:-2,tam:-4})}}]}},
{id:'mm_trieu_nghi',t:'Triều nghị đánh hay hòa',k:'Quan trường',job:['quan'],fixed:1,tags:{},
 c:(c,d)=>!!war(d)&&c.job==='quan'&&!!c.seat&&MO().moi(d.n)>=50,
 x:(c,d)=>{const w=war(d);if(!w)return 'Chiến sự đã yên.';return `Đánh ${esc(MO().tenN(MO().dich(w,d.n)))} đã ${thang(w)}, ${MO().ta(d.n)}. Buổi chầu hôm ấy, Hoàng thượng hỏi bá quan nên đánh tiếp hay giảng hòa; mọi ánh mắt dồn về hàng của ${N(c)}.`},
 o:(c,d)=>{const w=war(d);if(!w)return [{l:'Thôi',f:()=>''}];return [
  {l:'Dâng sớ xin giảng hòa, thương dân',r:[{tri:0.5,khau:0.7},55],
   y:cc=>{if(w)w.epHoa={n:d.n,den:S().t+6};return 'Lời sớ thống thiết, nhiều quan phụ họa. Hoàng thượng cho bàn việc sai sứ.'+tra('Triều đình','nghiêng về giảng hòa',true)+fx(cc,{fame:4,fav:-2})},
   n:cc=>'Phe chủ chiến đứng lên công kích: "Kẻ hèn nhát làm nhục quốc thể!"'+fx(cc,{fav:-5,risk:4,tam:-4})},
  {l:'Tâu nên đánh tới cùng, giữ thể diện nước',f:cc=>{MO().them(d.n,-6);return 'Lời tâu hùng hồn, Hoàng thượng gật đầu. Chiếu ra các trấn khích lệ quân dân.'+tra('Dân trong nước','bớt mỏi mệt nhờ khí thế',true)+fx(cc,{fav:3,fame:-2})}},
  {l:'Im lặng, xem chiều gió',f:cc=>'Buổi chầu tan, không ai nhớ mình đã nói gì.'+fx(cc,{fav:-1,tam:-3})}]}}
];});
