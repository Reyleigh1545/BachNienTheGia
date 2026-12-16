// TEST d.1.5.138 (Tin 82, phần hai): rải việc năm, phím cách dừng, hộp sảy thai.
//   node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-tin82b.js
(async()=>{const G=BNTG,ad=G._adm,X=ad.X||{},out=[],loi=[],errs=[],sl=ms=>new Promise(r=>setTimeout(r,ms));window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(z=>z&&z.stack||String(z)).join(' ').slice(0,300));ce(...a)};
const S=()=>G.S(),M=document.getElementById('modal'),O=document.getElementById('overlay');ad.closeModal();await sl(80);const ok=(t,v,x)=>{out.push(`${t}: ${v?'đúng':'SAI'}${x?' · '+x:''}`);if(!v)loi.push(t)};
const phim=(k,el)=>{const e=new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true});(el||document.activeElement||document.body).dispatchEvent(e);return e.defaultPrevented};
// 1. phím cách
ad.setRun(false,2);phim(' ');ok('1. phím cách cho chạy',ad.running()===true);phim(' ');ok('   phím cách dừng',ad.running()===false);
ad.setRun(true,5);const h=S().people[0];ad.openEv?0:0;S().queue=[{kind:'ev',cid:h.id,ev:'thai_dong',data:{_force:1}}];
// 2. hộp sảy thai với người thật: vợ có chồng trong nhà
const g=structuredClone(h);g.id='tv1';g.g=h.g==='nam'?'nữ':'nam';g.given='Thu Lan';g.spouse=h.id;h.spouse='tv1';g.inLaw=true;g.born=S().t-25*12;S().people.push(g);const me=h.g==='nữ'?h:g;S().queue=[{kind:'ev',cid:me.id,ev:'say_thai',data:{}}];
ad.nextPopup();await sl(30);const t=M.textContent.replace(/\s+/g,' ');ok('2. hộp sảy thai hiện',ad.modalOpen()&&/Không giữ được con/.test(t),t.slice(0,330));
const b=document.getElementById('odung');ok('3. nút dừng trên lớp phủ',b&&!b.hidden&&/Dừng/.test(b.textContent));
const n0=M.querySelectorAll('[data-ch]').length;phim(' ',M.querySelector('button'));ok('   phím cách lúc hộp mở: dừng, không chọn giùm',ad.running()===false&&M.querySelectorAll('[data-ch]').length===n0&&/Chạy tiếp/.test(b.textContent));
ad.setRun(true,5);b.click();ok('   bấm nút thì dừng',ad.running()===false);
ok('   không có lựa chọn kèm ngoặc',![...M.querySelectorAll('[data-ch]')].some(x=>/undefined|NaN/.test(x.textContent)));
const L=M.querySelectorAll('[data-ch]');L[1].click();await sl(30);out.push('   kết quả: '+M.textContent.replace(/\s+/g,' ').slice(0,330));ad.closeModal();await sl(20);ok('4. đóng hộp thì nút biến mất',b.hidden||ad.modalOpen());S().queue=[];ad.closeModal();
// 5. mỗi người đúng một tháng trong năm
{const sl2=G.ENGXslot||(ad.X&&ad.X.slot)||ad.slot;if(sl2){const t0=S().t;let sai=0;const d=Array(12).fill(0);for(let i=0;i<300;i++){let n=0;for(let m=0;m<12;m++){S().t=1200+m;if(sl2('p'+i*7)){n++;d[m]++}}if(n!==1)sai++}S().t=t0;ok('5. mỗi người một tháng riêng',sai===0&&Math.min(...d)>=10,'phân bố '+d.join(' '))}else ok('5. không gọi được slot',false)}
// 6. việc rai chạy đúng một lần mỗi năm
{const R0=ad.rai;if(R0){let n=0;R0._thu=()=>{n++};const t0=S().t;S().rai=null;S().t=2400;for(let m=0;m<36;m++){ad.xMonth();S().t++}delete R0._thu;S().t=t0;ok('6. việc rải chạy một lần mỗi năm',n===3,'3 năm: '+n)}else ok('6. không gọi được rai',false)}
out.push('LỖI: '+(loi.join('; ')||'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,4).join(' | '):'không'));return out.join('\n')})()
