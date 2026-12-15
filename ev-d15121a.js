/* Bách Niên Thế Gia · 7.0.0-d.1.5.121 · HỘP CHIẾN TRANH PHÁI CÁCH C (chủ dự án chọn sau Tin 43; Tin 74). Máy chạy ở world-phaichien.js.
   pcm_xu   người nhà là Võ lâm minh chủ xử tranh chấp hai phái trước khi khai chiến (tiệc giảng hòa, tra sổ phân xử, đem uy ép, mặc kệ)
   pcm_hop  minh chủ triệu tập võ lâm (đại hội lớn, họp chính phái, thư răn, không triệu)
   pcm_le   minh chủ thu lễ các phái (thu đủ, thu nửa, miễn, đem chia cho phái nghèo); tiền lấy thật từ kho phái
   pcm_ta   minh chủ đánh tà phái (hiệu triệu võ lâm khai chiến, tự dẫn môn hạ, thư răn, làm ngơ)
   phc_tran người nhà trong phái gặp trận của đoàn xuất chiến (xông lên, yểm hộ đồng môn, lo thuốc, tránh mặt)
   wlo_pchien  đoàn đệ tử phái xuất chiến đi vào khu nhà mình (tiếp tế, đóng cửa, báo quan, chỉ đường tắt)
   Tắt gh_minh_chu_viec cũ (tranh chấp không có phái thật), vì pcm_xu thay. */
window.EVF.push(G=>{
const {R,fx,esc}=G;const S=()=>G.S();const N=c=>esc(c.given);const m=v=>G.mm(v);const FM=v=>G.fmtMoney(v);
const tra=(ten,v)=>`<span class="fx"><span class="${v>=0?'up':'down'}">${ten} ${v>=0?'+':'−'}${Math.abs(v)}</span></span>`;
const PC=()=>window.BN_WPC;const H=()=>G.gh;
const sects=()=>(S().wr&&S().wr.sects)||[];const by=id=>sects().find(z=>z.id===id)||null;
const song=sc=>!!sc&&PC()&&PC().song(sc);
const tenP=p=>esc((window.D.PROV[p]||{}).n||p);
const chu=sc=>{const T=window.BN_TL;const f=T&&T.song?T.song().find(z=>z.sect===sc.id):null;return f&&f.chu&&f.chu.n?esc(f.chu.n):'chưởng môn'};
const srel=(sc,v)=>{if(!sc||!v)return '';sc.rel=Math.max(-100,Math.min(100,(sc.rel||0)+v));return tra('Quan hệ với '+sc.n,v)};
const srelL=(L,v,ten)=>{if(!L.length||!v)return '';L.forEach(sc=>{sc.rel=Math.max(-100,Math.min(100,(sc.rel||0)+v))});return tra(ten,v)};
const cpAdd=(c,v)=>{c.flags.ghCP=Math.max(0,(c.flags.ghCP||0)+v);return tra('Công phái',v)};
const lord=c=>!!(H()&&H().isLord&&H().isLord(c));
const W=()=>S().wr;
const yen=n=>{const w=W();w.gwarEnd=Math.max(w.gwarEnd==null?-999:w.gwarEnd,S().t-60+n);w.xuCho=null};
const MC=o=>Object.assign({k:'Giang hồ',fixed:1,tags:{}},o);
const khac=c=>sects().filter(z=>song(z)&&z.id!==(c.flags&&c.flags.ghs));
const ngheo=L=>L.slice().sort((a,b)=>(a.kho||0)-(b.kho||0))[0];
const chinhMoi=c=>{const me=by(c.flags&&c.flags.ghs);if(me&&song(me)&&me.al==='chinh')return me;return sects().filter(z=>song(z)&&z.al==='chinh').sort((a,b)=>(b.pow||50)-(a.pow||50))[0]||null};
return [
/* ---------- minh chủ xử tranh chấp ---------- */
MC({id:'pcm_xu',t:'Hai phái kiện lên minh chủ',c:(c,d)=>lord(c)&&!!(d&&song(by(d.a))&&song(by(d.b)))&&!W().gwar,
 x:(c,d)=>{const a=by(d.a),b=by(d.b);return `${esc(a.n)} và ${esc(b.n)} sắp đánh nhau ${esc(PC().lyTxt({a:a.id,b:b.id,ly:d.ly,vung:d.vung}))}. Chưởng môn hai bên là ${chu(a)} và ${chu(b)} cùng gửi thư lên minh chủ ${N(c)}, ai cũng nói phần phải về mình.`},
 o:(c,d)=>{const a=by(d.a),b=by(d.b);if(!a||!b)return [{l:'Thôi',f:()=>''}];const v=m(30);const sai=d.ly==='kho'?a:((a.pow||50)<(b.pow||50)?a:b);const phai=sai===a?b:a;return [
  {l:`Mở tiệc giảng hòa, minh chủ bù chỗ thiệt cho cả hai (${FM(v)})`,c:()=>G.money()>=v,f:cc=>{yen(0);return 'Hai chưởng môn uống chén rượu hòa, hẹn giữ ranh giới cũ.'+fx(cc,{money:-v,fame:3})+srel(a,6)+srel(b,6)}},
  {l:'Tra sổ thu phí, phân xử theo lẽ',r:[{_g:1,tri:0.6,eq:0.6},55],y:cc=>{yen(0);let t='';if((sai.kho||0)>0){const k=Math.round(sai.kho*0.15);sai.kho-=k;phai.kho=(phai.kho||0)+k;t=` ${esc(sai.n)} nộp bồi ${FM(k)} cho ${esc(phai.n)}.`}return `Sổ sách rõ ràng, ${esc(sai.n)} đuối lý, chịu lui.`+t+fx(cc,{fame:6})+srel(phai,8)+srel(sai,-8)},
   n:cc=>{PC().khai(a,b,d.ly,d.vung);return `${esc(sai.n)} không phục lời phân xử, kéo người đi đánh.`+fx(cc,{fame:-4,tam:-3})}},
  {l:'Đem uy minh chủ buộc hai phái bãi binh',r:[{_g:1,vo:1},62],y:cc=>{yen(0);return 'Không ai dám trái lời minh chủ, nhưng cả hai đều thấy bị ép.'+fx(cc,{fame:8})+srel(a,-5)+srel(b,-5)},
   n:cc=>{PC().khai(a,b,d.ly,d.vung);return 'Hai phái nhận lời ngoài miệng, tháng sau đã đánh nhau.'+fx(cc,{fame:-6,tam:-4})}},
  {l:'Để hai phái tự giải quyết',f:cc=>{PC().khai(a,b,d.ly,d.vung);return 'Giang hồ chê minh chủ đứng ngoài, hai phái khai chiến.'+fx(cc,{fame:-3,tam:2})}}]}}),
/* ---------- minh chủ triệu tập võ lâm ---------- */
MC({id:'pcm_hop',t:'Triệu tập võ lâm',c:c=>lord(c)&&khac(c).length>0,
 x:c=>`Đã lâu các phái không ngồi chung một bàn. Minh chủ ${N(c)} tính chuyện triệu tập võ lâm, bàn việc giữ hòa khí và chia lại địa bàn.`,
 o:c=>{const v=m(40),v2=m(10);const L=khac(c);const chinh=L.filter(z=>z.al==='chinh'),ta=L.filter(z=>z.al==='ta');const me=by(c.flags.ghs);return [
  {l:`Mở đại hội lớn, mời mọi phái (${FM(v)})`,c:()=>G.money()>=v,f:cc=>{yen(36);return 'Các phái thề ba năm không động binh với nhau.'+fx(cc,{money:-v,fame:8})+srelL(L,4,'Quan hệ với các phái')}},
  {l:`Họp riêng các chưởng môn chính phái (${FM(v2)})`,c:()=>G.money()>=v2,f:cc=>{if(me)me.pow=Math.min(100,(me.pow||50)+2);return 'Chính phái đứng về một phía, tà phái thấy bị gạt ra.'+fx(cc,{money:-v2,fame:3})+srelL(chinh,5,'Quan hệ với chính phái')+srelL(ta,-6,'Quan hệ với tà phái')+(me?tra('Thế '+me.n,2):'')}},
  {l:'Gửi thư răn các phái giữ hòa khí',r:[{_g:1,eq:1},50],y:cc=>{yen(24);return 'Thư minh chủ đến tay từng phái, giang hồ yên thêm hai năm.'+fx(cc,{fame:2})},n:cc=>'Thư gửi đi, chẳng phái nào hồi âm.'+fx(cc,{fame:-2})},
  {l:'Không triệu tập',f:cc=>'Minh chủ ở yên trên núi, có lời chê là hữu danh vô thực.'+fx(cc,{fame:-4,tam:3})}]}}),
/* ---------- minh chủ thu lễ các phái ---------- */
MC({id:'pcm_le',t:'Các phái nộp lễ minh chủ',c:c=>lord(c)&&khac(c).length>1,
 x:c=>{const L=khac(c);const ng=ngheo(L);return `Ba năm một kỳ, ${L.length} phái gửi lễ lên minh chủ ${N(c)}. ${esc(ng.n)} kho cạn, sứ giả xin khất.`},
 o:c=>{const L=khac(c);const ng=ngheo(L);const phan=z=>Math.round(Math.max(0,z.kho||0)*0.03);const cap=m(150);let tong=L.reduce((a,z)=>a+phan(z),0);const he=tong>cap?cap/tong:1;tong=Math.round(tong*he);
  const thu=k=>{L.forEach(z=>{z.kho=(z.kho||0)-Math.round(phan(z)*he*k)})};return [
  {l:'Thu đủ lệ',f:cc=>{thu(1);return 'Lễ vật chất đầy sân.'+fx(cc,{money:tong})+srelL(L,-3,'Quan hệ với các phái')}},
  {l:`Thu một nửa, miễn cho ${ng.n}`,f:cc=>{thu(0.5);return `${esc(ng.n)} cảm kích, các phái khác nộp nửa lệ.`+fx(cc,{money:Math.round(tong/2),fame:2})+srel(ng,6)}},
  {l:'Miễn lễ năm nay',f:cc=>'Các phái khen minh chủ rộng lượng.'+fx(cc,{fame:3})+srelL(L,2,'Quan hệ với các phái')},
  {l:`Thu đủ rồi đem chia cho ${ng.n}`,f:cc=>{thu(1);ng.kho=(ng.kho||0)+tong;return `${esc(ng.n)} có lương qua mùa đói, các phái giàu thì lầm bầm.`+fx(cc,{fame:6})+srel(ng,12)+srelL(L.filter(z=>z!==ng),-3,'Quan hệ với các phái khác')}}]}}),
/* ---------- minh chủ đánh tà phái ---------- */
MC({id:'pcm_ta',t:'Tà phái ép dân',c:(c,d)=>lord(c)&&!!(d&&song(by(d.s)))&&!W().gwar,
 x:(c,d)=>{const t=by(d.s);return `${esc(t.n)} ở ${tenP(t.p)} ngày càng ngang, dân quanh núi khổ vì bị ép nộp. Các phái chờ minh chủ ${N(c)} lên tiếng.`},
 o:(c,d)=>{const t=by(d.s);if(!t)return [{l:'Thôi',f:()=>''}];const v=m(20);const cm=chinhMoi(c);const K=(()=>{try{return G.kt.ensure().k[t.p]}catch(e){return null}})();const L=[];
  if(cm&&cm!==t)L.push({l:`Hiệu triệu võ lâm đánh ${t.n} (${FM(v)})`,c:()=>G.money()>=v,f:cc=>{const w=PC().khai(cm,t,'mc',t.p,{lien:1,da:3});return (w?`${esc(cm.n)} dẫn đầu các phái kéo quân lên núi.`:'Giang hồ đang có việc khác, lời hiệu triệu chưa thành.')+fx(cc,{money:-v,fame:w?6:0})+srel(t,-20)}});
  L.push({l:'Tự dẫn môn hạ lên núi hỏi tội',r:[{_g:1,vo:1},65],y:cc=>{t.pow=Math.max(5,(t.pow||50)-12);if((t.kho||0)>0)t.kho=Math.round(t.kho*0.7);if(K)K.thinh=Math.min(100,(K.thinh||50)+3);return `Chưởng môn ${chu(t)} cúi đầu nhận lỗi, trả lại của đã ép.`+tra('Thế '+t.n,-12)+fx(cc,{fame:10,vo:1})+srel(t,-15)},
   n:cc=>`Bị vây giữa núi, ${N(cc)} phá vòng mà về, mang thương.`+fx(cc,{suc:-R(12,20),fame:-6})+srel(t,-10)},
  {l:'Gửi thư răn đe',f:cc=>{t.pow=Math.max(5,(t.pow||50)-3);if(K)K.thinh=Math.min(100,(K.thinh||50)+1);return `${esc(t.n)} nới tay đôi chút.`+tra('Thế '+t.n,-3)+fx(cc,{fame:1})+srel(t,-10)}},
  {l:'Làm ngơ',f:cc=>{if(K)K.thinh=Math.max(0,(K.thinh||50)-2);return `Dân quanh ${tenP(t.p)} sa sút thêm, giang hồ bàn tán.`+fx(cc,{fame:-5})}});return L}}),
/* ---------- người nhà trong phái gặp trận ---------- */
{id:'phc_tran',t:'Hai phái giáp trận',k:'Giang hồ',fixed:1,tags:{},c:(c,d)=>!!(d&&c.flags&&c.flags.ghs===d.s&&by(d.s)&&by(d.o))&&G.age(c)>=16,
 x:(c,d)=>{const s=by(d.s),o=by(d.o);return `Đệ tử ${esc(s.n)} giáp trận với ${esc(o.n)} ở ${tenP(d.p)}. ${d.thang?'Phái mình đang thắng thế':'Phái mình núng thế'}${d.mat?`, đã mất ${d.mat} đồng môn`:''}. ${N(c)} ở trong đoàn.`},
 o:(c,d)=>{const s=by(d.s),o=by(d.o);const v=m(8);const w=W().gwar;const dang=w&&[w.a,w.b].includes(s.id)&&[w.a,w.b].includes(o.id);return [
  {l:'Xông lên giữa trận',r:[{_g:1,vo:1},60],y:cc=>{if(dang){if(w.a===s.id)w.da=(w.da||0)+1;else w.db=(w.db||0)+1}return 'Chém ngã người cầm cờ bên kia, đồng môn reo hò.'+fx(cc,{fame:5,vo:1})+cpAdd(cc,3)+(dang?tra('Thế trận của '+s.n,1):'')},
   n:cc=>'Trúng một chưởng vào ngực, được khiêng về.'+fx(cc,{suc:-R(10,18),tam:-4})+cpAdd(cc,1)},
  {l:'Yểm hộ đồng môn bị thương rút về',r:[{_g:1,eq:0.6,vo:0.4},50],y:cc=>'Kéo được mấy người bị thương ra khỏi vòng vây.'+fx(cc,{fame:2,eq:1})+cpAdd(cc,2)+srel(s,6),n:cc=>'Lạc giữa đám loạn, về được thì tay trắng.'+fx(cc,{suc:-R(5,10)})},
  {l:`Bỏ tiền lo thuốc men cho người bị thương (${FM(v)})`,c:()=>G.money()>=v,f:cc=>'Đồng môn nhớ ơn thuốc thang.'+fx(cc,{money:-v,fame:2})+srel(s,8)+cpAdd(cc,1)},
  {l:'Tránh mặt, không ra trận',f:cc=>'Đồng môn nhìn bằng con mắt khác.'+fx(cc,{tam:2})+srel(s,-10)+cpAdd(cc,-3)}]}},
/* ---------- đoàn xuất chiến đi qua khu nhà ---------- */
{id:'wlo_pchien',t:'Đệ tử phái kéo quân qua',k:'Đường xa',fixed:1,tags:{},c:(c,d)=>!!(window.BN_WLO&&d&&window.BN_WLO.cua(d.lo)),
 x:(c,d)=>{const o=window.BN_WLO.cua(d.lo);if(!o)return 'Đoàn đệ tử đã đi qua.';const s=by(o.sect),t=by(o.dich);const n=window.BN_WLO.npOf(o,c);if(n)d.npc=n.id;return `Chừng ${o.ng} đệ tử ${esc(s?s.n:'một phái')} mang binh khí đi ngang khu nhà mình, kéo tới ${tenP(o.muc)} đánh ${esc(t?t.n:'phái địch')}. Người dẫn đầu là ${esc(n?n.n:'một đệ tử chân truyền')}.`},
 o:(c,d)=>{const o=window.BN_WLO.cua(d.lo);if(!o)return [{l:'Thôi',f:()=>''}];const s=by(o.sect),t=by(o.dich);const v=m(5);const K=(()=>{try{return G.kt.ensure().k[S().loc.p]}catch(e){return null}})();return [
  {l:`Mang cơm nước, lương khô tiếp tế (${FM(v)})`,c:()=>G.money()>=v,f:cc=>{o.ng+=2;return 'Đệ tử ăn no, có mấy trai tráng trong vùng theo đi.'+tra('Người trong đoàn',2)+fx(cc,{money:-v})+srel(s,8)+srel(t,-6)}},
  {l:'Đóng cổng, giữ người nhà trong nhà',f:cc=>'Đoàn người đi qua trong một đêm.'+fx(cc,{tam:-1})},
  {l:'Báo quan sở tại',r:[{_g:1,eq:1},45],y:cc=>{o.ng=Math.max(1,o.ng-3);if(K)K.trat=Math.min(100,(K.trat||50)+2);return 'Nha dịch chặn đầu đường, bắt mấy kẻ ngổ ngáo.'+tra('Trật tự trong vùng',2)+srel(s,-8)+srel(t,4)},n:cc=>'Quan sở tại không muốn dây vào chuyện giang hồ.'+srel(s,-4)},
  {l:'Chỉ đường tắt qua núi',f:cc=>{o.di=Math.min(o.dg.len,o.di+o.dg.len*0.2);return 'Đoàn rút ngắn được mấy ngày đường.'+fx(cc,{fame:-1})+srel(s,5)+srel(t,-8)}}]}}
];});
window.EVPATCH=window.EVPATCH||[];
window.EVPATCH.push(function(E){return E.filter(e=>e.id!=='gh_minh_chu_viec')}); /* d.1.5.121: pcm_xu thay việc minh chủ cũ không có phái thật */
