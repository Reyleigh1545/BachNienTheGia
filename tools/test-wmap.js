// TEST BẢN ĐỒ THẾ GIỚI MỚI (d.1.5.94): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-wmap.js
// Mở trang Thế giới, kiểm bản đồ vẽ ra, phóng, bấm một thành, một khu, mở sơ đồ thành; gọi số liệu (world-so.js), mức biết (world-tin.js) cho mọi thành.
window.__p1=(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms));const out=[];const loi=[];
try{ad.closeModal()}catch(e){}await sl(50);
const W=window.D.WORLD;const ok=(c,m)=>{if(!c)loi.push(m)};
ok(window.BN_WSO&&window.BN_WTIN&&window.BN_WTHANH&&window.BN_WMAP,'thiếu module');
/* chạy vài tháng cho có bản chụp */
try{for(let i=0;i<14;i++){ad.closeModal&&ad.closeModal();G.S().queue.length=0;ad.advance()}}catch(e){out.push('step: '+e.message)}
const s=G.S();out.push('nơi ở: '+s.loc.p+' t'+s.loc.t+' · wtin nam '+(s.wtin&&s.wtin.nam)+' · số khu chụp '+(s.wtin?Object.keys(s.wtin.h).length:0));
/* số liệu mọi nơi */
let n=0;const t0=performance.now();for(const st of W.st){try{const o=window.BN_WSO.noi(st.id);if(!o||!(o.dan>=0))loi.push('noi '+st.id);n++}catch(e){loi.push('noi '+st.id+': '+e.message)}}
out.push('noi() '+n+' nơi trong '+Math.round(performance.now()-t0)+'ms');
for(const p in window.D.PROV){try{window.BN_WTIN.biet(p);window.BN_WTIN.banTin(p)}catch(e){loi.push('tin '+p+': '+e.message)}}
/* trang Thế giới */
const b=document.querySelector('[data-page="bando"]');ok(b,'không có nút Thế giới');if(b)b.click();await sl(300);
const vp=document.getElementById('wmap');ok(vp,'không có #wmap');
if(vp){const r=vp.getBoundingClientRect();out.push('khung '+Math.round(r.width)+'x'+Math.round(r.height)+' · lớp '+vp.className+' · số ký hiệu '+vp.querySelectorAll('[data-wm]').length);
  const tB=performance.now();window.BN_WMAP.dungBien();out.push('biên giới (đã đệm) '+Math.round(performance.now()-tB)+'ms');
  /* phóng */
  vp.dispatchEvent(new WheelEvent('wheel',{deltaY:-600,clientX:r.left+r.width/2,clientY:r.top+r.height/2,bubbles:true,cancelable:true}));await sl(80);
  out.push('sau phóng: s='+window.BN_WMAP.view.s.toFixed(2)+' lớp '+vp.className);
  /* bấm một thành bằng hàm thông tin */
  const th=W.st.find(z=>z.t===3);const h=window.BN_WMAP.info({k:'st',id:th.id});ok(/Xem sơ đồ/.test(h),'ô thông tin thành thiếu nút');out.push('ô '+th.n+': '+h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,260));
  const lang=W.st.find(z=>z.t===0);out.push('ô '+lang.n+': '+window.BN_WMAP.info({k:'st',id:lang.id}).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,180));
  out.push('ô khu: '+window.BN_WMAP.info({k:'khu',id:s.loc.p}).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,180));
  out.push('ô nhà: '+window.BN_WMAP.info({k:'nha',id:''}).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,160));
  const p0=W.poi.find(z=>z.k==='ai');if(p0)out.push('ô ải: '+window.BN_WMAP.info({k:'poi',id:p0.id}).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,140));
  /* bấm thật lên một ký hiệu kinh đang hiện */
  const el=vp.querySelector('.st.kinh[data-wm]');if(el){const rr=el.getBoundingClientRect();const x=rr.left+rr.width/2,y=rr.top+rr.height/2;
    vp.dispatchEvent(new PointerEvent('pointerdown',{clientX:x,clientY:y,bubbles:true,pointerId:1}));vp.dispatchEvent(new PointerEvent('pointerup',{clientX:x,clientY:y,bubbles:true,pointerId:1}));await sl(80);
    const tip=document.querySelector('#wmside .wm-cur');out.push('bấm kinh: cột trái '+(tip?'hiện':'ẩn')+' · '+(tip?tip.textContent.slice(0,60):''))}
  /* sơ đồ thành */
  const t1=performance.now();window.BN_WTHANH.mo(th.id);await sl(100);const md=document.getElementById('wthanh');ok(md&&md.querySelector('svg'),'không mở được sơ đồ');
  out.push('sơ đồ '+th.n+' '+Math.round(performance.now()-t1)+'ms, svg '+(md?md.innerHTML.length:0)+' ký tự');
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));await sl(50);ok(!document.getElementById('wthanh'),'Escape không đóng sơ đồ');
  /* vẽ lại trang giữ góc nhìn */
  const s1=window.BN_WMAP.view.s;b.click();await sl(200);ok(Math.abs(window.BN_WMAP.view.s-s1)<1e-6,'vẽ lại mất mức phóng');
  /* thử dựng sơ đồ cho mọi loại nơi */
  let ns=0;const t2=performance.now();for(const st of W.st.filter((z,i)=>i%9===0)){try{window.BN_WTHANH.svg(st,{dan:1000});ns++}catch(e){loi.push('svg '+st.id+': '+e.message)}}
  out.push('dựng '+ns+' sơ đồ trong '+Math.round(performance.now()-t2)+'ms')}
out.push('LỖI: '+(loi.length?loi.slice(0,20).join(' | '):'không'));
return out.join('\n')})().catch(e=>'CRASH '+e.stack);
// phần 2 (Tin 28): ô ảnh cao, nút dời nhà, trưởng làng là NPC thật, lớp chiến sự và thiên tai không lỗi
(async()=>{const p1=await window.__p1;const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms));const out=[p1],loi=[];const W=window.D.WORLD;
try{ad.closeModal()}catch(e){}
document.querySelector('[data-page="bando"]').click();await sl(300);const vp=document.getElementById('wmap');const r=vp.getBoundingClientRect();
for(let i=0;i<4;i++){vp.dispatchEvent(new WheelEvent('wheel',{deltaY:-400,clientX:r.left+r.width/2,clientY:r.top+r.height/2,bubbles:true,cancelable:true}));await sl(80)}
await sl(1500);out.push('phóng s='+BN_WMAP.view.s.toFixed(2)+' · ô cao đã tải '+vp.querySelectorAll('.wm-o.ok').length+'/'+vp.querySelectorAll('.wm-o').length);
const s=G.S();const st=W.stOf[s.loc.p].find(z=>z.id!==(W.stFor(s.loc.p,s.loc.t,s.loc.v)||{}).id);const h=BN_WMAP.info({k:'st',id:st.id});if(!/Dời nhà tới đây/.test(h))loi.push('thiếu nút dời nhà');
const d=BN_WSO.dauNp();out.push('trưởng nơi ở: '+(d?d.n+' (NPC '+d.id+')':'không'));if(!d)loi.push('không tạo được NPC trưởng làng');
const d2=BN_WSO.dauNoi(W.stFor(s.loc.p,s.loc.t,s.loc.v));if(d&&d2.np!==d.id)loi.push('dauNoi không trỏ NPC');
const e=G.tie.ensure(s.people.find(p=>p.id===s.head),{nghe:'lý trưởng',vai:['quen']});if(d&&e!==d)loi.push('ensure lý trưởng không lấy đúng người');
/* ép thiên tai và căng thẳng để vẽ thử */
s.w.dis.push({id:999,k:'lu',r:s.region||'trung',provs:[s.loc.p],since:s.t,until:s.t+6,sev:2,warned:0});if(s.w.ph)s.w.ph[0]=2;
document.querySelector('[data-page="bando"]').click();await sl(200);const v2=document.getElementById('wmap');
out.push('thiên tai '+v2.querySelectorAll('.thientai').length+' · căng thẳng '+v2.querySelectorAll('.cangthang').length+' · khu chọn '+v2.querySelectorAll('.khuchon').length);
/* bấm nút dời nhà mở hộp */
BN_WMAP.chon({k:'st',id:st.id});document.querySelector('[data-page="bando"]').click();await sl(200);const b=document.querySelector('#wmside [data-wmgo^="doi:"]');if(b){b.click();await sl(150);out.push('hộp dời: '+((document.querySelector('#modal')||{}).innerText||'').replace(/\s+/g,' ').slice(0,120))}else loi.push('không thấy nút dời trên ô');
out.push('LỖI 2: '+(loi.length?loi.join(' | '):'không'));window.__p2r=out.join(String.fromCharCode(10));return ''})().catch(e=>{window.__p2r='CRASH2 '+e.stack});
// phần 3 (đợt 2): doanh trại, đạo quân hành quân, vây thành, sự kiện wq_*, lớp bản đồ
(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms));while(!window.__p2r)await sl(200);const out=[],loi=[];const W=window.D.WORLD;const P=window.D.PROV;const s=G.S();
try{ad.closeModal()}catch(e){}
const tr=BN_WQ.trai();out.push('doanh trại '+tr.length+' · ví dụ '+tr.slice(0,3).map(z=>z.ten+' '+z.quan+' quân ('+z.dia+')').join('; '));if(!tr.length)loi.push('không có trại');
/* khai chiến giữa nước nhà và một nước giáp */
const nha=P[s.loc.p].nat;const bi=window.D.BORDER.findIndex(b=>b[0]===nha||b[1]===nha);const i0=bi>=0?bi:0;
const q0=Object.values(s.kt.n).reduce((a,o)=>a+o.quan,0);
G._v63.w_startWar(i0);const w=s.w.wars[s.w.wars.length-1];out.push('chiến tranh '+w.a+' và '+w.b+', tiền tuyến '+w.front.join(','));
let maxDao=0,vay=0,thang=0,lui=0,dc=0;const seen=new Set();const evs={};
for(let m=0;m<30&&s.w.wars.includes(w);m++){try{ad.closeModal()}catch(e){}(s.queue||[]).forEach(it=>{if(it.ev&&/^wq_/.test(it.ev))evs[it.ev]=(evs[it.ev]||0)+1});s.queue.length=0;
  try{ad.advance()}catch(e){loi.push('advance: '+e.stack.split(String.fromCharCode(10)).slice(0,4).join(' < '));break}
  const D=BN_WQ.dao();maxDao=Math.max(maxDao,D.length);D.forEach(a=>{seen.add(a.id);if(a.pha==='vay')vay++});}
(w.tran||[]).forEach(z=>{if(/chiếm|giành lại/.test(z.s))thang++;else if(/giữ được/.test(z.s))lui++;else dc++});
out.push('30 tháng: '+seen.size+' đạo quân, nhiều nhất cùng lúc '+maxDao+', tháng-vây '+vay+' · trận: hạ thành '+thang+', bị đẩy lui '+lui+', dã chiến '+dc);
out.push('nhật ký trận: '+(w.tran||[]).slice(0,5).map(z=>z.s).join(' | '));
const q1=Object.values(s.kt.n).reduce((a,o)=>a+o.quan,0);out.push('quân cả thiên hạ '+q0+' → '+q1);
if(!seen.size)loi.push('không có đạo quân nào xuất');
/* ép một đạo quân vây thành nhà */
const ke=window.BN_CT.giap(s.loc.p);let w2=s.w.wars.find(z=>z.a===nha||z.b===nha);if(!w2){const j=window.D.BORDER.findIndex(b=>b[0]===nha||b[1]===nha);if(j>=0){G._v63.w_startWar(j);w2=s.w.wars[s.w.wars.length-1]}}
if(w2){const dich=w2.a===nha?w2.b:w2.a;const ok=BN_WQ.xuat(w2,dich,nha,{p:s.loc.p,lay:false},0.6);const a=s.wq.dao[s.wq.dao.length-1];out.push('ép xuất: '+ok+' · '+(a?a.tuong+' '+a.quan+' quân từ '+a.tu+', đường '+Math.round(a.dg.len)+' dặm':'không'));
  if(a&&a.muc===s.loc.p){a.di=a.dg.len;a.pha='vay';a.luong=9;const h=W.stFor(s.loc.p,s.loc.t,s.loc.v);a.st=h&&h.t>=2?h.id:a.st;
    const n0=BN_WSO.noi(a.st);for(let k=0;k<3&&s.wq.dao.includes(a);k++){s.queue.length=0;BN_WQ.month()}const n1=BN_WSO.noi(a.st);out.push('vây 3 tháng: cổng '+n0.cong+'→'+n1.cong+', tường '+n0.tuong+'→'+n1.tuong+', kho '+n0.kho+'→'+n1.kho+', còn vây '+s.wq.dao.includes(a));}}
/* chạy thử mọi lựa chọn của sự kiện wq_* */
const E=ad.EVENTS();const hd=s.people.find(p=>p.id===s.head);
for(const id of ['wq_vay_thanh','wq_trung_thu','wq_giac_qua','wq_sua_thanh']){const ev=E.find(e=>e.id===id);if(!ev){loi.push('thiếu sự kiện '+id);continue}
  let a=s.wq.dao[0];if(!a&&id!=='wq_sua_thanh'){out.push(id+': không có đạo quân để thử');continue}
  const h=W.stFor(s.loc.p,s.loc.t,s.loc.v);const th=W.thanhOf(s.loc.p);const d=id==='wq_sua_thanh'?{st:th.id}:{dao:a.id};if(a&&id==='wq_vay_thanh'){a.st=th.id;a.muc=th.p}
  try{s.money=Math.max(s.money,500000);const x=ev.x(hd,d);const o=ev.o(hd,d);out.push(id+': '+x.replace(/<[^>]+>/g,'').slice(0,140)+' · '+o.length+' lựa chọn');
    o.forEach(op=>{try{const kq=op.f?op.f(hd):(op.y(hd)+' / '+op.n(hd));if(!kq)loi.push(id+' trả rỗng');}catch(e){loi.push(id+' '+op.l+': '+e.message)}})}catch(e){loi.push(id+': '+e.message)}}
/* bản đồ */
document.querySelector('[data-page="bando"]').click();await sl(300);const vp=document.getElementById('wmap');
out.push('bản đồ: lãnh thổ '+vp.querySelectorAll('.lanh').length+' nước · trại '+vp.querySelectorAll('.trai').length+' · đạo quân '+vp.querySelectorAll('.dq').length+' · đường hành quân '+vp.querySelectorAll('.hanhquan').length+' · vòng vây '+vp.querySelectorAll('.vaythanh').length);
const t0=tr[0];if(t0){const h=BN_WMAP.info({k:'tr',id:t0.p});out.push('ô trại: '+h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,140))}
const a1=BN_WQ.dao()[0];if(a1){const h=BN_WMAP.info({k:'dq',id:a1.id});out.push('ô đạo quân: '+h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,180))}
out.push('LỖI 3: '+(loi.length?loi.join(' | '):'không'));window.__p3=out.join('\n');return ''})().catch(e=>{window.__p3='CRASH3 '+e.stack});

(async()=>{while(!window.__p3)await new Promise(r=>setTimeout(r,200));return window.__p2r+'\n'+window.__p3})();
