// TEST ĐOÀN NGƯỜI, TƯỚNG THẬT, NGƯỜI NHÀ THEO QUÂN, XUNG ĐỘT CÓ QUÂN, TIN TRỄ, VIỆC GHẾ CỦA QUAN Ở XA (d.1.5.97, Tin 39)
// node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-wlo.js
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const txt=()=>{const M=document.querySelector('#modal');return M?(M.textContent||'').replace(/\s+/g,' ').trim():''};
const btns=()=>{const M=document.querySelector('#modal');return M?[...M.querySelectorAll('.choices button:not(:disabled), .choices .btn:not(:disabled)')]:[]};
const s=S();const h=s.people.find(p=>p.id===s.head);Object.assign(h,{tri:85,eq:75,mi:60,vo:70,suc:90});h.born=s.t-38*12;s.money=1e7;
const W=window.BN_WLO,Q=window.BN_WQ;s.wq=s.wq||{dao:[],n:1,sua:-999};const nha=window.D.PROV[s.loc.p].nat;
// A. sinh đoàn và đi 60 tháng
const dem={};let gap=0;for(let i=0;i<60;i++){W.month();s.queue.filter(q=>/^wlo_/.test(q.ev)).forEach(q=>{gap++;dem['gặp '+q.ev]=(dem['gặp '+q.ev]||0)+1});s.queue=s.queue.filter(q=>!/^wlo_/.test(q.ev));(s.wlo.l||[]).forEach(o=>{if(!o._d){o._d=1;dem[o.loai]=(dem[o.loai]||0)+1}});s.t++}
out.push('60 tháng: '+JSON.stringify(dem)+' · đang đi '+s.wlo.l.length+' · lượt gặp '+gap);if(!Object.keys(dem).length)loi.push('không sinh đoàn');
out.push('bản đồ hiện '+W.ds().length+' đoàn');
// B. mở từng hộp đoàn người, bấm từng lựa chọn
for(const loai of ['buon','quan','su','cuop','phai']){let o=null;for(let i=0;i<30&&!o;i++)o=W.moi(loai);if(!o){out.push('['+loai+'] không tạo được');continue}
  for(let i=0;i<5;i++){s.queue=[];G.enqueue('ev',s.head,{ev:'wlo_'+loai,data:{lo:o.id}});ad.nextPopup();await sl(10);const t=txt();if(!t){loi.push('wlo_'+loai+' không hiện');break}
    if(i===0){out.push(`[${loai}] ${t.slice(0,230)}`);if(/undefined|NaN|\[object/.test(t))loi.push(loai+' lời lỗi')}
    const b=btns();if(!b[i]){ad.closeModal();break}const l=b[i].textContent.trim();b[i].click();await sl(10);const k=txt();if(/undefined|NaN|\[object/.test(k))loi.push(loai+' kết quả lỗi: '+k.slice(-150));if(i===0)out.push('   '+l.slice(0,50)+' → '+k.slice(-170));ad.closeModal();await sl(3)}
  const n=o.np&&G.np.get(o.np);out.push('   người cầm đầu: '+(n?n.n+' ('+(n.vaiTxt||n.nghe||'')+')':'KHÔNG CÓ'));if(!n)loi.push(loai+' không có người thật')}
// C. tào vận: đoàn đi thật, tới nơi mới vào kho kinh
const kinh=Object.keys(window.D.PROV).find(p=>window.D.PROV[p].nat===nha&&window.D.PROV[p].k==='kinh');const KK=G.kt.ensure().k;const k0=KK[kinh].kho;
s.wlo.l=s.wlo.l.filter(o=>o.loai!=='tao');const ok=W.taoVan(nha,kinh,50000);const tv=s.wlo.l.find(o=>o.loai==='tao');
if(!ok||!tv)loi.push('không tạo được tào vận');else{out.push(`tào vận từ ${tv.tu} về ${kinh}, ${tv.dg.thang} tháng đường, ${tv.thoc} thạch`);let th=0;for(;th<24&&s.wlo.l.includes(tv);th++){W.month();s.queue=[];s.t++}
  const k1=KK[kinh].kho;out.push(`   tới sau ${th} tháng; kho kinh tăng ${k1-k0} (đoàn còn ${tv.thoc}, mất ${tv.mat||0})`);if(Math.abs(k1-k0-tv.thoc)>1)loi.push('kho kinh không tăng đúng số đoàn chở')}
// D. tướng thật, người nhà theo đạo quân
const p2=JSON.parse(JSON.stringify(h));p2.id='twlo1';p2.given='Thử';p2.job='quan_ngu';p2.lv=5;p2.away={type:'army',p:s.loc.p};p2.flags={};p2.merit=100;s.people.push(p2);
let w2=s.w.wars.find(z=>z.a===nha||z.b===nha);if(!w2){const j=window.D.BORDER.findIndex(b=>b[0]===nha||b[1]===nha);if(j>=0){G._v63.w_startWar(j);w2=s.w.wars[s.w.wars.length-1]}}
if(!w2)out.push('không gây được chiến tranh');else{const dich=w2.a===nha?w2.b:w2.a;s.wq.dao=s.wq.dao.filter(a=>a.nat!==nha);s.queue=[];const okx=Q.xuat(w2,nha,dich,{p:window.BN_CT.giap(s.loc.p).find(p=>window.D.PROV[p].nat===dich)||s.loc.p,lay:false},0.6);const a=s.wq.dao[s.wq.dao.length-1];
  out.push('xuất quân: '+okx+(a?` · chủ tướng ${a.tuong} (${a.tnp?'NPC thật '+a.tnp:a.tcid?'người nhà':'tên suông'}, ghế ${a.tkey||'-'}) · người nhà theo: ${(a.nha||[]).map(o=>o.id).join(',')||'không'}`:''));
  if(a&&!a.tnp&&!a.tcid)loi.push('chủ tướng không phải người thật');if(a&&!(a.nha||[]).some(o=>o.id==='twlo1'))loi.push('người nhà quan võ không theo quân');
  const qx=s.queue.find(q=>q.ev==='wq_xuat_quan');out.push('hộp xuất quân xếp hàng: '+!!qx);if(qx){ad.nextPopup();await sl(10);out.push('   '+txt().slice(0,200));const b=btns();if(b[0]){b[0].click();await sl(10);out.push('   → '+txt().slice(-120))}ad.closeModal()}
  const m0=p2.merit;let th=0;for(;th<30&&a&&s.wq.dao.includes(a);th++){Q.month();s.queue=[];s.t++;const dd=Q.dao().find(z=>z.id===a.id);if(dd&&dd.cu)out.push('   bản đồ thấy tin cũ '+dd.cu+' tháng')}out.push(`   đạo quân xong sau ${th} tháng; chiến công người nhà ${m0} → ${p2.merit}`);
  const hist=(a&&a.hist||[]).length;out.push('   ghi vị trí theo tháng: '+hist);}
// E. xung đột biên giới có quân
const bi=window.D.BORDER.findIndex(b=>b[0]===nha||b[1]===nha);if(bi>=0){const b=window.D.BORDER[bi];const x={i:bi,a:b[0],b:b[1],front:[b[4],b[5]],until:s.t+6,why:'thử'};s.w.xung=s.w.xung||[];s.w.xung.push(x);const n0=s.wq.dao.length;Q.xungQuan(x);const a=s.wq.dao[s.wq.dao.length-1];
  if(s.wq.dao.length===n0)loi.push('xung đột không có quân');else{out.push(`xung đột: ${a.tuong} đem ${a.quan} quân từ ${a.tu} quấy ${a.muc}`);let th=0;for(;th<20&&s.wq.dao.includes(a);th++){Q.month();s.queue=[];s.t++}out.push(`   rút sau ${th} tháng, lợi thế ghi: ${JSON.stringify(x.loi||{})}`)}
  s.w.xung=s.w.xung.filter(z=>z!==x)}
// F. tin trễ: đạo quân ở xa hiện theo bản tin cũ
{const L=Q.dao();out.push('đạo quân trên bản đồ: '+L.length+' · tin cũ: '+L.filter(a=>a.cu>0).map(a=>a.cu+' tháng').join(', '))}
// G. quan ở xa tự quyết việc ghế
{const p3=JSON.parse(JSON.stringify(h));p3.id='twlo2';p3.given='Xa';p3.job='quan';p3.flags={};p3.away={type:'office'};s.people.push(p3);const sk=ad.tool.seats().find(x=>{const T=G.seatTm(x.k);const Wh=G.seatWh(x.k);return T&&T.tag==='dan'&&!T.mil&&Wh&&Wh.local});ad.tool.seatForce(p3,sk.k);p3.away={type:'office'};
  out.push('quan ở xa do người chơi điều khiển: '+window.BN_WQ.X.EC.isCtrl(p3));const lg0=(s.log||[]).length;s.queue=[];G.enqueue('ev',p3.id,{ev:'qtv_dan2',data:{}});ad.nextPopup();await sl(10);const t=txt();const lg=(s.log||[]).slice(0,1).map(x=>x.m||'').join(' | ');
  out.push('   hộp hiện: '+(t?t.slice(0,80):'không')+' · nhật ký: '+lg.slice(0,220));if(!/tự quyết/.test(lg)&&!/tự quyết/.test(t))loi.push('quan ở xa không tự quyết việc ghế');ad.closeModal()}
// H. ơn oán từ việc ghế
{const n=G.tie.ensure(h,{key:'twlo:np',vai:'quen',nghe:'dân làng'});const H=window.BN_QVH();const o0=n.on||0,a0=n.oan||0;H.rel(n,20,'thử');H.rel(n,-20,'thử');out.push(`ơn oán NPC sau việc ghế: ơn ${o0}→${n.on||0}, oán ${a0}→${n.oan||0}`);if(!(n.on>o0&&n.oan>a0))loi.push('việc ghế không ghi ơn oán')}
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,6).join(' | '):'không'));return out.join('\n')})()
