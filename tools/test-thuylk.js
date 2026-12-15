// TEST d.1.5.132 (thủy chiến, vùng cát cứ): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-thuylk.js
// 1. Thuyền chiến có ở nước ven biển, đóng thêm bằng quốc khố. 2. Trận thủy: báo trước, thuyền chìm, quân mất, làm chủ mặt biển, sức cộng. 3. Cát cứ: thuế không về khố, quân theo thủ lĩnh, thủ lĩnh là người thật.
// 4. Kết cục: dẹp, tự trị, theo nước khác, thủ lĩnh chết. 5. Sáu hộp: mọi lựa chọn bấm được, đổi thật. 6. Kết cục với người nhà đã chọn phe. 7. Đọc không tạo dữ liệu.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(z=>z&&z.stack||String(z)).join(' '));ce(...a)};
const M=document.querySelector('#modal');const txt=()=>(M.textContent||'').replace(/\s+/g,' ').trim();const TH=window.BN_THUY,LK=window.BN_LK,D=window.D,P=D.PROV;
if(!TH||!LK)return 'KHÔNG CÓ BN_THUY/BN_LK';G.kt.ensure();
const h0=S().people.find(p=>p.id===S().head);h0.born=S().t-40*12;G.mkSpouse(h0,true);S().queue=[];const GOC=structuredClone(S());const NAT0={};for(const p in P)NAT0[p]=P[p].nat;const B=D.BORDER;
const reset=()=>{for(const p in P)P[p].nat=NAT0[p];ad.setS(structuredClone(GOC));ad.closeModal();const W=S().w;W.wars=[];W.lk=[];W.lkCu={};W.lm=[];S().queue=[];S().sched=[];S().war=null;S().money=1e7;return W};
const dau=()=>S().people.find(p=>p.id===S().head);const nn=()=>TH.nhaNat();
const mkW=i=>{const W=S().w;const w={id:800+W.wars.length,i,a:B[i][0],b:B[i][1],why:'thử',since:S().t,until:S().t+400,front:[B[i][4],B[i][5]],chiem:{},gop:{},diem:0,next:S().t+999};W.wars.push(w);W.ph[i]=3;return w};
const ib=B.findIndex(b=>TH.ben(b[0]).length&&TH.ben(b[1]).length&&(b[0]==='trieu'||b[1]==='trieu'));
// 1
{reset();TH.thang();const t0=Object.keys(S().kt.n).map(n=>[n,TH.tau(n),TH.can(n),TH.ben(n).length]);out.push('1. thuyền (có/cần/khu biển): '+t0.filter(x=>x[3]).map(x=>`${x[0]} ${x[1]}/${x[2]}/${x[3]}`).join(', '));
 if(t0.some(x=>!x[3]&&x[1]))loi.push('nước không biển có thuyền');if(t0.some(x=>x[3]&&!x[1]))loi.push('nước ven biển không có thuyền');
 const o=S().kt.n.trieu;o.thuyen=20;o.thu=o.thu||200000;o.bac=Math.max(o.bac,500000);const b0=o.bac;TH.nam();out.push(`   đóng thuyền: 20→${o.thuyen}, khố −${Math.round(b0-o.bac)}`);if(!(o.thuyen>20&&o.bac<b0))loi.push('đóng thuyền không trừ khố')}
// 2
{const W=reset();const w=mkW(ib);let dem=0,keo=0;for(let k=0;k<36;k++){const tr=w.bien&&w.bien.tran||0;const ta=TH.tau(w.a),tb=TH.tau(w.b);S().t++;TH.thang();if(w.bien.hen)keo++;if((w.bien.tran||0)>tr){dem++;if(dem===1){out.push(`2. trận đầu: thuyền ${w.a} ${ta}→${TH.tau(w.a)}, ${w.b} ${tb}→${TH.tau(w.b)}; làm chủ: ${TH.chu(w)}; mô tả: ${TH.moTa(w)}; sức +${TH.suc(w,TH.chu(w))}`);if(!(TH.tau(w.a)<ta&&TH.tau(w.b)<tb))loi.push('trận thủy không mất thuyền')}}}
 out.push(`   36 tháng: ${dem} trận, tin: ${W.news.filter(x=>/Thủy quân/.test(x.m)).slice(0,2).map(x=>x.m).join(' | ')}`);if(dem<2||dem>8)loi.push('số trận thủy lạ: '+dem)}
// 3
const coVung=()=>{const p=Object.keys(P).find(q=>P[q].nat==='trieu'&&P[q].k!=='kinh'&&q!==S().loc.p&&window.BN_CT.giap(q).some(r=>P[r].nat!=='trieu')&&!window.BN_CT.KINH.has(q));return p};
{reset();const p=coVung();const o=S().kt.n.trieu;const q0=o.quan;const z=LK.noi(p);const np=LK.thuLinh(z);out.push(`3. ${z.ten} (${z.chuc}) cát cứ ${P[p].n}: ${z.why}; quân theo ${z.quan}, quân nước ${q0}→${o.quan}; người thật: ${!!np}; nghề ${np&&np.nghe}; sức nước ${LK.suc('trieu')}; phần thuế ${LK.phan(p)}`);
 if(!np||!(o.quan<q0)||LK.phan(p)!==0||LK.suc('trieu')!==-4)loi.push('cát cứ không đổi thật');
 out.push('   bảng:'+LK.bang().replace(/<[^>]+>/g,' ').replace(/\s+/g,' '));
 const snap=structuredClone(S());const mr=Math.random;const gieo=()=>{let a=12345;Math.random=()=>{a=(a*1103515245+12345)%2147483648;return a/2147483648}};gieo();G.kt.nam();const t1=S().kt.n.trieu.thu,th=S().kt.k[p].thue;ad.setS(snap);S().w.lk=[];gieo();G.kt.nam();const t2=S().kt.n.trieu.thu;Math.random=mr;out.push(`   thu quốc khố cùng hạt giống: có vùng cát cứ ${t1}, không có ${t2}; thuế khu ấy ${th} thạch`);if(!(t1<t2))loi.push('cát cứ không làm giảm thu')}
// 4
for(const [ten,duc,tai,tran] of [['vua hiền',70,65,0],['vua kém',30,35,0],['vua kém, đang đánh nước khác',30,35,1]]){const kq={};for(let k=0;k<60;k++){reset();const kg=S().dyn.k;kg.duc=duc;kg.tai=tai;if(tran)mkW(ib);const p=coVung();const z=LK.noi(p);if(!z){kq.loi=(kq.loi||0)+1;continue}let r=null;for(let m=0;m<120&&LK.tim(z.id)&&z.pha==='cu';m++){S().t++;r=LK.tien(z)}const c=z.pha==='tri'?'tri':P[p].nat!=='trieu'?'theo':r||'con';kq[c]=(kq[c]||0)+1}out.push(`4. 60 vùng, 10 năm, ${ten}: `+JSON.stringify(kq));if((tran?!kq.theo:Object.keys(kq).length<2)||kq.loi)loi.push('kết cục chỉ một kiểu: '+ten)}
{reset();const p=coVung();const z=LK.noi(p);const n=LK.theo(z);out.push(`   theo nước khác: ${n}, khu nay thuộc ${P[p].nat}; còn vùng ${S().w.lk.length}`);if(n&&P[p].nat!==n)loi.push('theo mà khu không đổi');
 reset();const z2=LK.noi(coVung());const q=S().kt.n.trieu.quan;const n2=LK.thuLinh(z2);G.npc.die(n2);LK.tien(z2);out.push(`   thủ lĩnh chết: còn vùng ${S().w.lk.length}, quân trả ${S().kt.n.trieu.quan-q}`);if(S().w.lk.length)loi.push('thủ lĩnh chết mà vùng còn')}
// 5
const goi=async(c,id,data)=>{S().queue=[];G.enqueue('ev',c.id,{ev:id,data:Object.assign({_force:1},data)});ad.nextPopup();await sl(10);return txt()};
const bam=async i=>{const bs=[...M.querySelectorAll('.choices [data-ch]')];if(!bs[i])return null;bs[i].click();await sl(10);const t=txt();ad.closeModal();return t};
const ngoac=t=>/\(|\)/.test((t||'').replace(/\([^)]*(?:vàng|bạc|đồng|lạng|quan)[^)]*\)/g,''));
async function thu(id,so,dung,kiem){for(let i=0;i<so;i++){const z=dung();const t=await goi(z.ai,id,z.data||{});if(i===0){out.push(`5. ${id}: `+t.slice(0,420));if(ngoac(t))loi.push(id+' lời kể có ngoặc')}const r=await bam(i);out.push(`   #${i+1}: ${(r||'KHÔNG BẤM ĐƯỢC').slice(-210)} · ${kiem(z)}`);if(!r)loi.push(id+' #'+(i+1)+' không bấm được');else if(ngoac(r))loi.push(id+' #'+(i+1)+' có ngoặc');if(/undefined|NaN|\[object/.test(t+r))loi.push(id+' có undefined')}}
const linh=()=>{const h=dau();const c=S().people.find(p=>p.id===h.spouse);c.g='nam';c.born=S().t-24*12;ad.setJob(c,'quan_ngu');c.away={type:'army',p:TH.ben(nn())[0]};c.lv=2;c.suc=80;return c};
await thu('thc_tran',4,()=>{reset();const c=linh();const w=mkW(ib);TH.thang();for(let k=0;k<30&&!(w.bien&&w.bien.hen&&w.bien.hen.nha.length);k++){S().queue=[];w.bien.hen=null;TH.xuat(w)}const h=w.bien.hen;return {ai:c,w,h,c,data:{w:w.id,n:nn(),t:h.t}}},z=>{const m0=z.c.merit;z.h.t=S().t;const r=TH.danh(z.w);const l=(S().log||[])[0];return `vai ${z.h.nha[0]&&z.h.nha[0].vai}, mod ${JSON.stringify(z.h.mod)}, ${r&&r.thang===nn()?'thắng':'thua'}, công ${m0.toFixed(1)}→${z.c.merit.toFixed(1)}; nhật ký: ${String(l&&(l.m||l.s||l.x||JSON.stringify(l))).slice(0,160)}`});
const oBien=()=>{const p=TH.ben(nn())[0];S().loc.p=p;return p};
await thu('thc_phong_toa',4,()=>{reset();oBien();const w=mkW(ib);TH.thang();w.bien.chu=w.a===nn()?w.b:w.a;w.bien.den=S().t+6;const h=dau();ad.setJob(h,'hangrong');return {ai:h,data:{w:w.id},t0:TH.tau(nn())}},z=>`thuyền ${z.t0}→${TH.tau(nn())}`);
await thu('thc_cuop_bo',4,()=>{reset();const p=oBien();const w=mkW(ib);TH.thang();const n=w.a===nn()?w.b:w.a;return {ai:dau(),n,data:{n,p},t0:TH.tau(n),m0:S().money}},z=>`thuyền địch ${z.t0}→${TH.tau(z.n)}, quỹ −${Math.round(z.m0-S().money)}`);
const vungNha=()=>{reset();const p=coVung();S().loc.p=p;S().loc.nat=P[p].nat;const z=LK.noi(p);const h=dau();return {z,h,npc:z.np}};
const ta=z=>`thế ${z.z.the}, mod ${z.z.mod}, lệnh ${z.z.lenh}, phe ${z.ai.flags.lkTheo?z.ai.flags.lkTheo.phe:'-'}`;
await thu('lk_nha',4,()=>{const v=vungNha();return {ai:v.h,z:v.z,data:{id:v.z.id,npc:v.npc}}},ta);
const quan=()=>{const h=dau();ad.setJob(h,'quan');h.lv=4;if(!h.seat)h.seat='trihuyen|'+S().loc.p;return h};
await thu('lk_quan',3,()=>{const v=vungNha();return {ai:quan(),z:v.z,data:{id:v.z.id,npc:v.npc}}},ta);
await thu('lk_trieu_nghi',4,()=>{const v=vungNha();return {ai:quan(),z:v.z,data:{id:v.z.id,npc:v.npc},b:S().kt.n.trieu.bac}},z=>ta(z)+`, khố ${Math.round(S().kt.n.trieu.bac-z.b)}`);
// 6
for(const [phe,kq] of [['theo','dep'],['trieu','dep'],['theo','tri'],['trieu','tri']]){const v=vungNha();const h=v.h;h.flags.lkTheo={id:v.z.id,phe,quan:0,t:S().t};S().queue=[];if(kq==='tri')LK.tuTri(v.z);else{for(let k=0;k<80&&LK.tim(v.z.id);k++){v.z.the=1;LK.dep(v.z)}}const l=(S().log||[]).slice(0,4).map(x=>x.m||x.s||x.x||JSON.stringify(x)).find(x=>/cát cứ|nhớ công|công /.test(x));out.push(`6. ${phe}, ${kq}: ${String(l).slice(0,170)}; hàng chờ ${S().queue.map(q=>q.k||q.kind||q.type).join(',')}; cờ còn ${!!h.flags.lkTheo}`);if(h.flags.lkTheo)loi.push('cờ lkTheo không xóa')}
// 7
{reset();const a=JSON.stringify(S());for(const p in P)LK.diem(p),LK.phan(p);for(const n in S().kt.n)TH.tau(n),TH.can(n),LK.suc(n);LK.thueNha();LK.bang();const b=JSON.stringify(S());out.push('7. đọc không đổi ván: '+(a===b));if(a!==b)loi.push('hàm đọc tạo dữ liệu')}
for(const p in P)P[p].nat=NAT0[p];
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,6).join(' | '):'không'));return out.join('\n')})()
