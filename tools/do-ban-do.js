// ĐO VÀ THỬ BẢN ĐỒ CANVAS (Tin 75, d.1.5.122): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/do-ban-do.js
// Đo: số nút DOM, thời gian mở trang, mỗi khung khi kéo, khi phóng, vẽ lại khi tháng trôi.
// Thử: dấu theo tầng phóng, bấm kinh thì cột trái hiện, bấm đất trống thì chọn khu, nhãn đang hiện không chồng nhau, vòng đỏ theo chỗ chọn, bàn phím, ảnh nền đã vẽ.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const now=()=>performance.now();const raf=()=>new Promise(r=>requestAnimationFrame(()=>r()));const M=BN_WMAP;
if(!G.S().pages.includes('bando'))G.S().pages.push('bando');try{G.render&&G.render()}catch(e){}await raf();
let t0=now();document.querySelector('[data-page="bando"]').click();await raf();await raf();out.push(`mở trang Thế giới: ${(now()-t0).toFixed(0)} ms`);
let vp=document.getElementById('wmap');if(!vp)return 'không thấy #wmap';
await sl(1500);M.dbg.ve();
out.push(`nút DOM cả trang: ${document.getElementsByTagName('*').length}, trong bản đồ: ${vp.getElementsByTagName('*').length}, canvas ${vp.querySelector('canvas')?vp.querySelector('canvas').width+'x'+vp.querySelector('canvas').height:'KHÔNG'}`);
const SC=M.dbg.canh();out.push(`cảnh: ${SC.m.length} dấu, ${SC.ln.length} nét, ${SC.ci.length} vòng, lãnh thổ ${SC.lanh?'có':'không'}`);if(SC.m.length<300)loi.push('ít dấu bất thường');
{const cv=vp.querySelector('canvas');const d=cv.getContext('2d').getImageData(cv.width/2|0,cv.height/2|0,1,1).data;out.push('điểm ảnh giữa khung: '+[...d].join(','));if(d[0]===0xd9&&d[1]===0xcc&&d[2]===0xad)loi.push('ảnh nền chưa vẽ')}
const datV=async(s,cx,cy)=>{const r=vp.getBoundingClientRect();M.view.s=s;M.view.x=r.width/2-cx*s;M.view.y=r.height/2-cy*s;vp.querySelector('[data-wmz="1"]').click();vp.querySelector('[data-wmz="-1"]').click();await raf()};
const W=window.D.WORLD;const kinh=SC.m.find(m=>m.kinh);
for(const s of [0.25,0.5,0.9,1.4,2.2]){await datV(s,kinh.x,kinh.y);const thay=SC.m.filter(m=>M.dbg.thay(m)).length,nh=SC.m.filter(m=>M.dbg.thay(m)&&M.dbg.nhanThay(m)).length;out.push(`phóng ${s}: tầng z${M.dbg.z()}, dấu hiện ${thay}, nhãn hiện ${nh}`)}
{const r=vp.getBoundingClientRect();const L=SC.m.filter(m=>M.dbg.thay(m)&&M.dbg.nhanThay(m)).map(m=>{const cx=m.x*M.view.s+M.view.x+m.ox,cy=m.y*M.view.s+M.view.y+m.oy+(m.ty!=null?m.ty:m.lc==='lt'?-13:16);return [cx-m.w/2,cy-m.h+2,cx+m.w/2,cy+2]}).filter(b=>b[2]>0&&b[0]<r.width&&b[3]>0&&b[1]<r.height);
 let chong=0;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1])chong++}out.push(`nhãn trong khung ${L.length}, cặp chồng nhau ${chong}`);if(chong)loi.push('nhãn chồng nhau')}
{const r=vp.getBoundingClientRect();const sx=kinh.x*M.view.s+M.view.x,sy=kinh.y*M.view.s+M.view.y;const m=M.dbg.trung(sx,sy);out.push('dấu dưới kinh: '+(m?m.key+' '+m.lab:'KHÔNG'));if(!m||!m.kinh)loi.push('không bấm trúng kinh');
 const ev=(t,x,y)=>vp.dispatchEvent(new PointerEvent(t,{pointerId:3,clientX:x,clientY:y,bubbles:true,pointerType:'mouse'}));ev('pointerdown',r.left+sx,r.top+sy);ev('pointerup',r.left+sx,r.top+sy);await sl(150);
 vp=document.getElementById('wmap');const cur=document.querySelector('#wmside .wm-cur');out.push('bấm kinh: cột trái '+(cur?cur.textContent.replace(/\s+/g,' ').slice(0,70):'TRỐNG'));if(!cur)loi.push('bấm kinh không hiện thông tin');
 const mk=vp.querySelector('.wm-mk');out.push('vòng đỏ: '+(mk&&mk.style.display!=='none'?mk.style.transform:'ẩn'));if(!mk||mk.style.display==='none')loi.push('không có vòng đỏ chỗ chọn')}
{const x0=M.view.x;vp.focus();vp.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true}));out.push('phím trái: x '+x0.toFixed(0)+' → '+M.view.x.toFixed(0));if(M.view.x===x0)loi.push('phím mũi tên không dời')}
const r=vp.getBoundingClientRect();const cx=r.left+r.width/2,cy=r.top+r.height/2;
const ev=(type,x,y)=>vp.dispatchEvent(new PointerEvent(type,{pointerId:1,clientX:x,clientY:y,bubbles:true,pointerType:'mouse'}));
const khung=async(n,f)=>{const L=[];for(let i=0;i<n;i++){const a=now();f(i);await raf();L.push(now()-a)}L.sort((a,b)=>a-b);return `tb ${(L.reduce((s,x)=>s+x,0)/L.length).toFixed(1)} ms, 95% ${L[Math.floor(L.length*0.95)].toFixed(1)} ms, chậm nhất ${L[L.length-1].toFixed(1)} ms, khung trên 33 ms: ${L.filter(v=>v>33).length}`};
await datV(1.4,kinh.x,kinh.y);
ev('pointerdown',cx,cy);out.push('kéo 60 khung ở phóng 1,4: '+await khung(60,i=>ev('pointermove',cx+i*6,cy+i*3)));ev('pointerup',cx+360,cy+180);await sl(200);
out.push('phóng 40 khung: '+await khung(40,i=>vp.dispatchEvent(new WheelEvent('wheel',{deltaY:i<20?-40:40,clientX:cx,clientY:cy,bubbles:true,cancelable:true}))));await sl(200);
{const tA=now();ev('pointerdown',cx,cy);ev('pointermove',cx+50,cy);ev('pointerup',cx+50,cy);await raf();out.push(`buông tay → khung kế: ${(now()-tA).toFixed(1)} ms`)}
{const L=[];for(let i=0;i<6;i++){const tA=now();try{G.render()}catch(e){}await raf();L.push(now()-tA)}out.push('vẽ lại trang 6 lần: '+L.map(x=>x.toFixed(0)).join(', ')+' ms')}
{vp=document.getElementById('wmap');const r2=vp.getBoundingClientRect();let ok=false;for(let k=0;k<40&&!ok;k++){const sx=30+Math.random()*(r2.width-60),sy=30+Math.random()*(r2.height-60);if(M.dbg.trung(sx,sy))continue;const wx=(sx-M.view.x)/M.view.s,wy=(sy-M.view.y)/M.view.s;if(!W.ownerAt(wx,wy))continue;
  const e2=(t)=>vp.dispatchEvent(new PointerEvent(t,{pointerId:4,clientX:r2.left+sx,clientY:r2.top+sy,bubbles:true,pointerType:'mouse'}));e2('pointerdown');e2('pointerup');await sl(150);vp=document.getElementById('wmap');ok=M.sel&&M.sel.k==='khu';out.push('bấm đất trống: '+(ok?'chọn khu '+M.sel.id:'không chọn'))}if(!ok)loi.push('bấm đất trống không chọn khu')}
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,5).join(' | '):'không'));return out.join('\n')})()
