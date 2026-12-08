// TEST TOÀN BỘ THAO TÁC BẢN ĐỒ (Tin 34, 35): WS=1280,800 node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-wmap2.js
// d.1.5.95: bảng thông tin là cột trái (#wmside), chỗ đang chọn có vòng đỏ (.wm-mark). Đo: thu nhỏ thấy cả bản đồ, ký hiệu bấm được (bị che, điểm bấm nhỏ),
// nhãn chồng nhau (không tính nhãn đã ẩn), bấm từng loại ký hiệu: cột trái đúng nơi, khu đúng, vòng đỏ đúng chỗ, thành và trấn không ghi lý trưởng,
// bấm đất trống ra khu, nút Xem sơ đồ, Dời nhà.
(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms));const out=[];const loi=[];const W=window.D.WORLD;
const txt=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
try{ad.closeModal()}catch(e){}
try{for(let i=0;i<14;i++){ad.closeModal&&ad.closeModal();G.S().queue.length=0;ad.advance()}}catch(e){out.push('step: '+e.message)}
try{ad.closeModal()}catch(e){}
out.push('cửa sổ '+innerWidth+'x'+innerHeight);
const dongHop=()=>{for(let i=0;i<6;i++){try{G.S().queue.length=0;ad.closeModal()}catch(e){}const o=document.getElementById('overlay');if(!o||getComputedStyle(o).display==='none'||!o.classList.contains('show')&&getComputedStyle(o).visibility==='hidden')break}};
const vao=async()=>{dongHop();const b=document.querySelector('[data-page="bando"]');if(b)b.click();await sl(250);return document.getElementById('wmap')};
let vp=await vao();if(!vp)return 'KHÔNG CÓ #wmap';
const V=BN_WMAP.view;const datV=async(s,cx,cy)=>{dongHop();vp=document.getElementById('wmap');const r=vp.getBoundingClientRect();V.s=s;V.x=r.width/2-cx*s;V.y=r.height/2-cy*s;window.dispatchEvent(new Event('resize'));await sl(120)};
let r=vp.getBoundingClientRect();const sd=()=>document.getElementById('wmside');
const sr=sd().getBoundingClientRect();out.push('khung bản đồ '+Math.round(r.width)+'x'+Math.round(r.height)+' ở x='+Math.round(r.left)+' · cột trái '+Math.round(sr.width)+'x'+Math.round(sr.height)+' ở x='+Math.round(sr.left)+' · đỉnh khung cách đầu trang '+Math.round(r.top+scrollY)+'px');
if(sr.left>=r.left)loi.push('cột thông tin không nằm bên trái bản đồ');
const leg=vp.querySelector('.wm-leg').getBoundingClientRect();out.push('chú giải (gập) cao '+Math.round(leg.height)+'px, rộng '+Math.round(leg.width)+'px');
/* 1. thu nhỏ hết cỡ, nút xem cả bản đồ */
for(let i=0;i<30;i++)vp.dispatchEvent(new WheelEvent('wheel',{deltaY:800,clientX:r.left+r.width/2,clientY:r.top+r.height/2,bubbles:true,cancelable:true}));await sl(150);
const thay=()=>[Math.round(Math.min(1,r.width/(W.W*V.s))*100),Math.round(Math.min(1,r.height/(W.H*V.s))*100)];
let [tx0,ty0]=thay();out.push('thu nhỏ hết cỡ: s='+V.s.toFixed(3)+' · thấy '+tx0+'% bề ngang, '+ty0+'% bề dọc · bản đồ lệch giữa: x='+Math.round(V.x)+', y='+Math.round(V.y));
if(tx0<99||ty0<99)loi.push('Không thu nhỏ được để thấy toàn bản đồ');
await datV(1.2,W.W/2,W.H/2);vp.querySelector('[data-wmz="2"]').click();await sl(100);[tx0,ty0]=thay();out.push('nút xem cả bản đồ: thấy '+tx0+'% x '+ty0+'%');if(tx0<99||ty0<99)loi.push('nút xem cả bản đồ không hiện hết');
/* 2. từng mức phóng: ký hiệu bấm được, nhãn chồng */
const s0=G.S();const nha=W.stFor?W.stFor(s0.loc.p,s0.loc.t,s0.loc.v):null;const c0=nha?[nha.x,nha.y]:[W.W/2,W.H/2];
const MUC=[0.35,0.6,0.9,1.5,2.5];
for(const s of MUC){await datV(s,c0[0],c0[1]);r=vp.getBoundingClientRect();
  const els=[...vp.querySelectorAll('[data-wm]')].filter(e=>{const b=e.getBoundingClientRect();return b.width>0&&b.right>r.left&&b.left<r.right&&b.bottom>r.top&&b.top<r.bottom&&getComputedStyle(e).display!=='none'});
  let nho=0,che=0,cheVD=[];const loai={};
  for(const e of els){const k=e.dataset.wm.split(':')[0];loai[k]=(loai[k]||0)+1;const b=(e.querySelector('.hit')||e).getBoundingClientRect();
    if(Math.min(b.width,b.height)<14)nho++;
    const x=b.left+b.width/2,y=b.top+b.height/2;if(x<r.left||y<r.top||x>r.right||y>r.bottom)continue;const h=document.elementFromPoint(x,y);const hh=h&&h.closest('[data-wm]');
    if(hh!==e){che++;if(cheVD.length<4)cheVD.push(e.dataset.wm+' bị '+(hh?hh.dataset.wm:(h&&h.closest('.wm-leg')?'chú giải':h&&h.closest('.wm-ctl')?'nút':h?h.tagName:'?'))+' che')}}
  const tx=[...vp.querySelectorAll('svg text')].filter(t=>{if(t.classList.contains('an')||getComputedStyle(t).display==='none'||t.closest('[style*="display: none"]'))return false;const b=t.getBoundingClientRect();return b.width>0&&b.right>r.left&&b.left<r.right&&b.bottom>r.top&&b.top<r.bottom&&!t.classList.contains('vung')&&!t.classList.contains('so')});
  const B=tx.map(t=>t.getBoundingClientRect());let chong=0;const vd=[];for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],c=B[j];const ox=Math.min(a.right,c.right)-Math.max(a.left,c.left),oy=Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top);if(ox>3&&oy>3){chong++;if(vd.length<5)vd.push(tx[i].textContent+' × '+tx[j].textContent)}}
  const an=vp.querySelectorAll('svg text.an').length;
  out.push(`phóng ${s} (lớp ${vp.className}): ${els.length} ký hiệu ${JSON.stringify(loai)}; điểm bấm dưới 14px: ${nho}; bị che ở tâm: ${che} ${cheVD.join('; ')}; nhãn hiện ${tx.length}, ẩn vì chồng ${an}, cặp còn chồng ${chong}${vd.length?': '+vd.join(' | '):''}`)}
/* 3. bấm thật vào từng loại ký hiệu, xem cột trái và vòng đỏ */
const bam=async e=>{const b=(e.querySelector('.hit')||e).getBoundingClientRect();const x=b.left+b.width/2,y=b.top+b.height/2;
  vp.dispatchEvent(new PointerEvent('pointerdown',{clientX:x,clientY:y,bubbles:true,pointerId:7}));vp.dispatchEvent(new PointerEvent('pointerup',{clientX:x,clientY:y,bubbles:true,pointerId:7}));await sl(80);vp=document.getElementById('wmap');return [x,y]};
const thongKe={};const mau={};
for(const s of [0.9,1.5,2.5]){await datV(s,c0[0],c0[1]);
  const ids=[...vp.querySelectorAll('[data-wm]')].filter(e=>{const b=e.getBoundingClientRect();const rr=vp.getBoundingClientRect();return b.width>0&&b.left>rr.left+10&&b.right<rr.right-10&&b.top>rr.top+10&&b.bottom<rr.bottom-10&&getComputedStyle(e).display!=='none'}).slice(0,50).map(e=>e.dataset.wm);
  for(const dw of ids){await datV(s,c0[0],c0[1]);const e=vp.querySelector(`[data-wm="${CSS.escape(dw)}"]`);if(!e)continue;
    const k=dw.split(':')[0]+(e.classList.contains('kinh')?'-kinh':e.classList.contains('l1')&&dw.startsWith('st')?'-thanh':e.classList.contains('l3')&&dw.startsWith('st')?'-tran':'');
    const T=thongKe[k]=thongKe[k]||{n:0,khongMo:0,saiNoi:0,lyTruong:0,khongDau:0,lechDau:0,saiKhu:0};T.n++;
    await bam(e);const cur=sd().querySelector('.wm-cur');if(!cur){T.khongMo++;continue}const noi=txt(cur.innerHTML);
    const id=dw.split(':').slice(1).join(':');
    if(k.startsWith('st')){const st=W.stById[id];if(st&&noi.indexOf(st.n)<0)T.saiNoi++;if(st&&st.t>=1&&/Lý trưởng|Xã trưởng|Trưởng làng/.test(noi))T.lyTruong++;if(st&&window.D.PROV[st.p]&&sd().querySelector('.wm-khu').innerText.indexOf(window.D.PROV[st.p].n)<0)T.saiKhu++}
    const mk=vp.querySelector('.wm-mark');if(!mk||mk.style.display==='none'){T.khongDau++}else{const b=mk.querySelector('.mk1').getBoundingClientRect();const e2=vp.querySelector(`[data-wm="${CSS.escape(dw)}"]`);const b2=e2&&(e2.querySelector('.hit')||e2).getBoundingClientRect();if(b2&&Math.hypot(b.left+b.width/2-(b2.left+b2.width/2),b.top+b.height/2-(b2.top+b2.height/2))>20)T.lechDau++}
    const btn=[...cur.querySelectorAll('[data-wmgo]')].map(b=>b.dataset.wmgo.split(':')[0]);
    if(!mau[k]||cur.offsetHeight>mau[k].cao)mau[k]={cao:cur.offsetHeight,btn:btn.join(','),noi:noi.slice(0,300)}}}
out.push('BẤM KÝ HIỆU: '+JSON.stringify(thongKe));
for(const k in thongKe){const T=thongKe[k];if(T.khongMo)loi.push(k+': '+T.khongMo+' lần không hiện thông tin');if(T.lyTruong)loi.push(k+': còn ghi lý trưởng');if(T.khongDau)loi.push(k+': không có vòng đánh dấu');if(T.saiNoi)loi.push(k+': sai nơi');if(T.saiKhu)loi.push(k+': cột trái sai khu')}
for(const k in mau)out.push('  '+k+' (cao '+mau[k].cao+'px, nút '+(mau[k].btn||'không')+'): '+mau[k].noi);
const sdx=sd();out.push('cột trái: cao '+sdx.clientHeight+'px, nội dung '+sdx.scrollHeight+'px (cuộn được: '+(sdx.scrollHeight>sdx.clientHeight)+')');
/* bấm vào đất trống */
let trong=0,moKhu=0;
for(let i=0;i<12;i++){await datV(0.9,c0[0],c0[1]);r=vp.getBoundingClientRect();const x=r.left+40+Math.random()*(r.width-80),y=r.top+40+Math.random()*(r.height-120);const h=document.elementFromPoint(x,y);if(h&&h.closest('[data-wm],.wm-leg,.wm-ctl'))continue;
  const wx=(x-r.left-V.x)/V.s,wy=(y-r.top-V.y)/V.s;const p=W.ownerAt(wx,wy);if(!p||!window.D.PROV[p])continue;trong++;
  vp.dispatchEvent(new PointerEvent('pointerdown',{clientX:x,clientY:y,bubbles:true,pointerId:8}));vp.dispatchEvent(new PointerEvent('pointerup',{clientX:x,clientY:y,bubbles:true,pointerId:8}));await sl(80);vp=document.getElementById('wmap');
  const ten=window.D.PROV[p].n;const cur=sd().querySelector('.wm-cur');if(cur&&cur.innerText.indexOf(ten)>=0&&sd().querySelector('.wm-khu').innerText.indexOf(ten)>=0)moKhu++}
out.push('bấm đất trống '+trong+' lần, cột trái chuyển đúng khu '+moKhu+' lần');if(moKhu<trong)loi.push('bấm đất trống không chuyển khu đủ');
/* Xem sơ đồ */
const th=W.st.find(z=>z.t===2);BN_WMAP.chon({k:'st',id:th.id});await vao();vp=document.getElementById('wmap');
const b=sd().querySelector('[data-wmgo^="so:"]');if(b){b.click();await sl(300)}const wt=document.getElementById('wthanh');out.push('Xem sơ đồ: '+(b?'có nút':'KHÔNG CÓ NÚT')+', hộp sơ đồ '+(wt&&!wt.hidden&&getComputedStyle(wt).display!=='none'?'mở':'KHÔNG MỞ'));
try{const x=wt&&wt.querySelector('.wthanh-x');if(x)x.click()}catch(e){}
const bd=sd().querySelector('[data-wmgo^="doi:"]');out.push('nút Dời nhà tới đây: '+(bd?'có':'không'));
/* bỏ chọn */
const x0=sd().querySelector('.wm-tipx');if(x0){x0.click();await sl(60)}out.push('bỏ chọn: '+(sd().querySelector('.wm-cur')?'VẪN CÒN':'đã bỏ')+', vòng đỏ '+(document.querySelector('#wmap .wm-mark').style.display==='none'?'ẩn':'CÒN'));
out.push('LỖI: '+(loi.length?loi.join(' | '):'không'));return out.join('\n')})().catch(e=>'CRASH '+e.stack);
