// TEST d.1.5.133 (lưu lúc hộp đang mở): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-luuhop.js
// Chuyển tab, tắt màn hình thì game tự lưu. 1. Hộp sự kiện đang chờ chọn vẫn còn sau khi nạp lại; đã chọn rồi thì không ra lại. 2. Hộp tang gia chủ: nạp lại còn hộp tang, rồi tới kế vị.
// 3. Hộp tang người cuối: nạp lại còn, bấm là hết ván. 4. Ván hỏng sẵn (gia chủ đã mất không ai kế, cả nhà đã mất): tự chữa khi sang tháng.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();const O=document.getElementById('overlay')||document.querySelector('#modal').parentElement;
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(z=>z&&z.stack||String(z)).join(' '));ce(...a)};
const M=document.querySelector('#modal');const txt=()=>(M.textContent||'').replace(/\s+/g,' ').trim();const dung=(b,t)=>{if(!b)loi.push(t);return b?'đúng':'SAI'};
/* giả chuyển tab: game lưu vào ô; rồi nạp lại từ ô như mở lại trang */
const an=()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));delete document.hidden};
const nap=async()=>{const n=S().slot||1;const t=localStorage.getItem(ad.slotKey?ad.slotKey(n):Object.keys(localStorage).find(k=>{try{const o=BNSER.dec(localStorage.getItem(k));return o&&o.people&&o.slot===n}catch(e){return false}}));ad.setS(BNSER.dec(t));await sl(40)};
const h=S().people.find(p=>p.id===S().head);h.born=S().t-40*12;const sp=G.mkSpouse(h,true);S().queue=[];const GOC=structuredClone(S());
const lai=async()=>{ad.setS(structuredClone(GOC));ad.closeModal();await sl(30);S().queue=[]};
const ev=ad.EVENTS().find(e=>e.id==='d631_thu_nguoi_xua')||ad.EVENTS().find(e=>!e.fixed&&!e.job&&!e.arc&&!e.age);
// 1
{await lai();G.enqueue('ev',S().head,{ev:'tbb_x',data:{}});S().queue=[];G.enqueue('ev',S().head,{ev:ev.id,data:{_force:1}});ad.nextPopup();await sl(20);const t0=txt().slice(0,80);const q0=S().queue.length;an();dung(S().queue.length===q0,'lưu làm đổi hàng chờ của ván đang chơi');await nap();const t1=txt().slice(0,80);out.push(`1. hộp "${ev.id}" trước: ${t0.slice(0,50)} · sau nạp: ${t1.slice(0,50)} · ${dung(t1&&t1===t0,'nạp lại mất hộp sự kiện')}`);
 const b=M.querySelector('.choices [data-ch]:not(:disabled)');if(b)b.click();await sl(20);const kq=txt().slice(0,60);an();await nap();out.push(`   đã chọn rồi mới lưu: kết quả "${kq.slice(0,40)}", nạp lại hộp: "${txt().slice(0,50)}" · ${dung(txt().slice(0,80)!==t0,'đã chọn mà nạp lại hộp ra lần nữa')}`)}
// 1b. d.1.5.136: hộp đi qua đúng đường người chơi gặp (rnd, không ép), kể cả sự kiện có hồi chiêu FIXCD và 'fx|'
{const E=ad.EVENTS();const L=E.filter(e=>!e.fixed&&!e.arc&&!e.job&&typeof e.t==='string').slice(0,400);let thu=0,con=0;const mat=[];
 for(const e of L){if(thu>=60)break;await lai();S().money=1e6;const hh=S().people.find(p=>p.id===S().head);G.enqueue('ev',hh.id,{ev:e.id,data:{},rnd:1});try{ad.nextPopup()}catch(er){continue}/* chuyện cần người đi kèm trong dữ liệu */await sl(5);if(!ad.modalOpen()||!M.querySelector('[data-ch]'))continue;thu++;const tt=e.t,n0=(S().evl||[]).length;const co=txt().includes(tt);an();await nap();if(co&&!txt().includes(tt))mat.push(e.id);else con++;if((S().evl||[]).length!==n0)mat.push(e.id+' ghi sổ hai lần')}
 out.push(`1b. sự kiện ngẫu nhiên: thử ${thu}, còn sau nạp ${con} · ${dung(thu>=40&&!mat.length,'mất hộp ngẫu nhiên: '+mat.slice(0,8).join(', '))}`);
 for(const id of ['w63_duong_xa','tc_cuop_duong','rg_tranh_cai','hg_n_tindon','w63_chay_loan']){if(!E.find(e=>e.id===id))continue;await lai();G.enqueue('ev',S().head,{ev:id,data:{}});ad.nextPopup();await sl(5);if(!ad.modalOpen()){out.push('   '+id+': không mở ở ván này');continue}an();await nap();out.push(`   ${id}: ${dung(ad.modalOpen()&&!!M.querySelector('[data-ch]'),'mất hộp '+id)}`)}}
// 2
{await lai();const c=S().people.find(p=>p.id===S().head);G.die?G.die(c,'mất vì bệnh'):ad.xfn.die?ad.xfn.die(c,'mất vì bệnh'):G.npc&&0;if(c.dead==null)window.BN_LK.X.EC.die(c,'mất vì bệnh');ad.nextPopup();await sl(20);const a=/Tang sự/.test(txt());an();await nap();const b=/Tang sự/.test(txt());out.push(`2. hộp tang gia chủ: mở ${a}, nạp lại còn ${dung(b,'nạp lại mất hộp tang gia chủ')}`);
 const f=M.querySelector('[data-f]');if(f)f.click();await sl(40);const k=/Chọn gia chủ mới/.test(txt());an();await nap();out.push(`   tới kế vị: ${k}, lưu nạp lại vẫn kế vị: ${dung(/Chọn gia chủ mới/.test(txt()),'nạp lại mất hộp kế vị')}`);const p=M.querySelector('[data-h]');if(p)p.click();await sl(40);const g=S().people.find(x=>x.id===S().head);out.push(`   gia chủ mới còn sống: ${dung(g&&g.dead==null,'không có gia chủ mới')}`)}
// 3
{await lai();const X=window.BN_LK.X;S().people.forEach(p=>{if(p.dead==null)X.EC.die(p,'mất trong trận dịch')});for(let i=0;i<6&&!S().over;i++){if(!ad.modalOpen())ad.nextPopup();await sl(20);an();await nap();const f=M.querySelector('[data-f]');if(f)f.click();await sl(40)}out.push(`3. cả nhà mất: ván khép ${dung(S().over===true,'cả nhà mất mà ván không khép')} · ${txt().slice(0,60)}`)}
// 4
{await lai();let c=S().people.find(p=>p.id===S().head);c.dead=S().t;S().queue=[];ad.advance();ad.nextPopup();await sl(30);out.push(`4. ván cũ mất kế vị: ${dung(/Chọn gia chủ mới/.test(txt()),'ván mất kế vị không tự chữa')}`);
 await lai();S().people.forEach(p=>p.dead=S().t);S().queue=[];ad.advance();await sl(30);out.push(`   ván cũ không còn ai: ${dung(S().over===true,'ván không còn ai không khép')}`)}
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,4).join(' | '):'không'));return out.join('\n')})()
