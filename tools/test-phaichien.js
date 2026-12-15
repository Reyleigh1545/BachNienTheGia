// TEST d.1.5.121 (chiến tranh phái cách C): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-phaichien.js
// 1. nguyên cớ kinh tế 2. khai chiến, đoàn xuất chiến, đụng trận, tới nơi 3. kết thúc: vùng thu phí, kho, đệ tử, tan phái
// 4. hộp minh chủ pcm_xu, pcm_hop, pcm_le, pcm_ta 5. phc_tran 6. wlo_pchien 7. 20 năm tự chạy
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const M=document.querySelector('#modal');const PC=BN_WPC;const W=S().wr;const L=W.sects;
const txtR=()=>((M.querySelector('.result')||{}).textContent||'').replace(/\s+/g,' ');
async function bam(ev,cid,data,i){S().queue=[];G.enqueue('ev',cid,{ev,data});ad.nextPopup();await sl(10);const b=M.querySelectorAll('[data-ch]');if(!b.length){const t=(M.textContent||'').replace(/\s+/g,' ').slice(0,160);ad.closeModal();return {l:'(không có hộp)',r:t,n:0}}
  const x=(M.querySelector('.evtext,.ev-x,p')||M).textContent.replace(/\s+/g,' ').slice(0,220);if(!b[i]){ad.closeModal();return {l:'(thiếu '+i+')',r:'',n:b.length,x}}const l=b[i].textContent.trim();b[i].click();await sl(10);const r=txtR();ad.closeModal();if(/undefined|NaN|\[object/.test(r+x))loi.push(ev+' lựa chọn '+i+' có chữ lỗi');return {l,r,n:b.length,x}}
// 1
{const a=L[0],b=L[1];a.p=b.p;a.pow=60;b.pow=50;const X1=PC.timXung().filter(k=>k.a===a&&k.b===b);out.push('1. cùng khu thu phí: '+X1.map(k=>k.ly).join(','));if(!X1.some(k=>k.ly==='vung'))loi.push('không thấy tranh vùng');
 const c2=L[2];c2.kho=-5000;c2.p=L[3].p;L[3].kho=1e9;const X2=PC.timXung().filter(k=>k.a===c2&&k.ly==='kho');out.push('   phái cạn kho lấn phái giàu: '+X2.length);if(!X2.length)loi.push('không thấy lấn kho');
 const ta=L.find(z=>z.al==='ta'),ch=L.find(z=>z.al==='chinh'&&z!==a&&z!==b);if(ta&&ch){ch.p=ta.p;ch.pow=70;G.kt.ensure().k[ta.p].thinh=30;const X3=PC.timXung().filter(k=>k.a===ch&&k.b===ta&&k.ly==='ta');out.push('   tà phái ép dân: '+X3.length);if(!X3.length)loi.push('không thấy đánh tà')}}
// 2
const a=L[0],b=L.find(z=>z!==a&&z.p!==a.p)||L[1];W.gwar=null;b.pow=50;a.pow=60;const ds0a=a.ds,ds0b=b.ds;
const w=PC.khai(a,b,'vung',b.p);out.push('2. khai chiến: '+(w?PC.lyTxt(w):'KHÔNG'));if(!w)loi.push('khai chiến hỏng');
let n=0;for(let i=0;i<12;i++){PC.month();n=Math.max(n,(S().wlo.l||[]).filter(o=>o.loai==='pchien').length)}out.push('   đoàn xuất chiến cùng lúc nhiều nhất: '+n);if(!n)loi.push('không xuất đoàn');
{const lo=BN_WLO;const o=PC.xuat(a,b,w),q=PC.xuat(b,a,w);if(o&&q){o._p=q._p='test';const da0=w.da,db0=w.db,tu0=(S().wphai.tu||[]).length;const s0=a.ds+b.ds;PC.tran(o,q,w);out.push(`   đụng trận: điểm ${da0}/${db0} → ${w.da}/${w.db}, đệ tử hai phái ${s0} → ${a.ds+b.ds}, sổ tử trận +${(S().wphai.tu||[]).length-tu0}`);if(w.da+w.db<=da0+db0)loi.push('trận không cộng điểm');if(a.ds+b.ds>=s0)loi.push('trận không chết ai')}else loi.push('không dựng được đoàn để thử trận')
 const o2=PC.xuat(a,b,w);if(o2){const k0=b.kho,d0=w.da+w.db,s1=b.ds+a.ds;PC.toi(o2);out.push(`   tới nơi đánh: điểm +${w.da+w.db-d0}, đệ tử hai phái ${s1} → ${a.ds+b.ds}`);if(w.da+w.db===d0)loi.push('tới nơi không đánh')}}
// 3
{const win=a,lose=b;lose.kho=200000;lose.ds=200;win.ter=[];const k0=win.kho||0;PC.ket(win,lose,{a:a.id,b:b.id,vung:'x_khu_thu'.replace('x_khu_thu',L[5].p),ly:'vung'});
 out.push(`3. thắng: vùng thu phí ${JSON.stringify(win.ter)}, kho +${(win.kho||0)-k0}; thua: đệ tử 200 → ${lose.ds}, kho ${lose.kho}`);if(!(win.ter||[]).length)loi.push('thắng không lấy vùng');if(lose.ds>=200)loi.push('thua không mất người');
 const z=L[6];z.ds=35;z.pow=10;PC.ket(a,z,{a:a.id,b:z.id,vung:z.p});out.push('   phái yếu thua: tan='+(z.tan!=null)+', đệ tử '+z.ds+', vùng thu phí có tàn dư: '+PC.vungPhi(z).length+', còn sống trong giang hồ: '+PC.song(z));if(z.tan==null)loi.push('phái kiệt không tan');
 if(PC.timXung().some(k=>k.a===z||k.b===z))loi.push('phái đã tan vẫn bị kéo vào chiến tranh')}
// 4
W.gwar=null;const h=S().people.find(p=>p.id===S().head);Object.assign(h,{vo:180,tri:90,eq:90,job:'hiep',lv:3});h.born=S().t-40*12;S().money=5e6;const me=L.find(z=>z.al==='chinh'&&z.tan==null&&z!==a&&z!==b);h.flags.ghs=me.id;h.flags.gh=3;G.gh.lam(h,'thử');
out.push('4. minh chủ là người nhà: '+G.gh.isLord(h));const x1=L.find(z=>z!==me&&PC.song(z)),x2=L.find(z=>z!==me&&z!==x1&&PC.song(z));
for(let i=0;i<4;i++){W.gwar=null;W.gwarEnd=-999;const r=await bam('pcm_xu',h.id,{a:x1.id,b:x2.id,ly:'vung',vung:x2.p},i);if(i===0)out.push('   pcm_xu: '+r.x);out.push(`   [${i}] ${r.l.slice(0,50)} → ${r.r.slice(0,140)} · chiến: ${W.gwar?'có':'không'}`);if(i===3&&!W.gwar)loi.push('mặc kệ mà không khai chiến');if(i===0&&W.gwar)loi.push('giảng hòa mà vẫn khai chiến')}
for(const id of ['pcm_hop','pcm_le','pcm_ta'])for(let i=0;i<4;i++){W.gwar=null;const ta=L.find(z=>z.al==='ta'&&PC.song(z));const m0=S().money;const r=await bam(id,h.id,{s:ta&&ta.id},i);out.push(`   ${id}[${i}] ${r.l.slice(0,50)} → ${r.r.slice(0,120)}${id==='pcm_le'?' · công quỹ '+(S().money-m0):''}`);if(r.n<2)loi.push(id+' không ra hộp')}
// 5
{W.gwar=null;const c=S().people.find(p=>p.id===S().head);const r=[];for(let i=0;i<4;i++){const q=await bam('phc_tran',c.id,{s:c.flags.ghs,o:x1.id,p:x1.p,thang:1,mat:3},i);r.push(`[${i}] ${q.l.slice(0,40)} → ${q.r.slice(0,100)}`)}out.push('5. phc_tran\n   '+r.join('\n   '))}
// 6
{const w2=PC.khai(x1,x2,'kho',x2.p)||W.gwar;const o=PC.xuat(x1,x2,W.gwar);if(o){const r=[];for(let i=0;i<4;i++){const q=await bam('wlo_pchien',S().head,{lo:o.id},i);if(i===0)r.push(q.x);r.push(`[${i}] ${q.l.slice(0,40)} → ${q.r.slice(0,100)}`)}out.push('6. wlo_pchien\n   '+r.join('\n   '))}else loi.push('không dựng được đoàn cho wlo_pchien')}
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,5).join(' | '):'không'));return out.join('\n')})()
