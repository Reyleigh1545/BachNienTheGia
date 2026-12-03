// Bấm thử bảng admin mới: mở các tab, chạy các nút Dựng và Soi. node tools/run.js "file:///.../admin.html" tools/test-admin.js
(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const G=BNTG,ad=G._adm,out=[];ad.closeModal();
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
q('[data-tog]').click();await sl(100);
for(const t of ['chon','chinh','choi','tk','kho','arc','dung','soi']){const b=q(`[data-tab="${t}"]`);if(!b){out.push('THIEU tab '+t);continue}b.click();await sl(80);out.push('tab '+t+': '+(q('#adm .adbody')||{innerHTML:''}).innerHTML.length+' ky tu')}
q('[data-tab="dung"]').click();await sl(80);
const S=G.S();
// dời nơi ở
const sel=q('[data-dz="loc"]');const opt=[...sel.options].find(o=>o.value&&o.value!==S.loc.p);sel.value=opt.value;sel.dispatchEvent(new Event('change'));await sl(80);
q('[data-dz="locT"]').value='2';q('[data-dz="locT"]').dispatchEvent(new Event('change'));await sl(80);
q('[data-dzdo="loc"]').click();await sl(80);out.push('doi noi o -> '+S.loc.p+' tier '+S.loc.t+' (mong '+opt.value+' / 2)');
// đặt ghế
const qi=q('[data-dzq]');qi.value='huyện';qi.dispatchEvent(new Event('input'));await sl(80);
const bs=qa('[data-dzseat]');out.push('ghe tim duoc: '+bs.length);bs[0].click();await sl(80);const h=G.P(S.head);out.push('gia chu: nghe '+h.job+' ghe '+(h.seat||'khong'));
// giang hồ
q('[data-dz="gh"]').value='3';q('[data-dz="gh"]').dispatchEvent(new Event('change'));await sl(80);
q('[data-dzdo="gh"]').click();await sl(80);out.push('gh='+h.flags.gh+' nghe='+h.job);
// soi
q('[data-tab="soi"]').click();await sl(80);out.push('soi: '+qa('#adm .adlist div').length+' dong');
q('[data-dz="path"]').value='head';q('[data-dz="path"]').dispatchEvent(new Event('input'));q('[data-dzdo="view"]').click();await sl(80);
out.push('xem: '+(q('#adm pre')||{textContent:''}).textContent.slice(0,40));
q('[data-dz="path"]').value='money';q('[data-dz="path"]').dispatchEvent(new Event('input'));
q('[data-dz="val"]').value='12345';q('[data-dz="val"]').dispatchEvent(new Event('input'));q('[data-dzdo="set"]').click();await sl(80);out.push('gan money -> '+S.money);
return out.join('\n')})()
