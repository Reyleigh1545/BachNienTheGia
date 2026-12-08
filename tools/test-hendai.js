// TEST d.1.5.102: node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-hendai.js
// Việc hẹn từ 13 tháng trở lên truyền cho con cháu khi người giữ mất (chủ dự án chọn "Tất cả truyền lại"); hẹn ngắn không truyền.
(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(100);const out=[],loi=[];const S=()=>G.S();
try{
 const L=G.alive().filter(p=>G.inClan(p)&&G.kidsOf(p).some(k=>k.dead==null&&G.inClan(k)&&!k.inLaw&&G.age(k)>=18));
 let c=L.find(p=>!G.isHead(p))||L[0];
 if(!c){/* dựng: gia chủ có một con 20 tuổi */const h=G.alive().find(p=>p.id===S().head);const k=G.mkPerson({g:'nam',age:20,parents:[h.id]});if(k){k.parents=[h.id];if(!S().people.includes(k))S().people.push(k)}c=h}
 const ids=['vay_nang_lai','cv_giac_mong','lw_42'];const dai=ids.find(i=>ad.EVENTS().some(e=>e.id===i))||'vay_nang_lai';
 S().sched=S().sched.filter(x=>x.cid!==c.id);
 G.later(c,dai,30,{});G.later(c,dai,6,{ngan:1});
 const s0=S().sched.filter(x=>x.cid===c.id);out.push(`1. ${c.given}: hẹn ${dai} 30 tháng (dấu dai: ${!!s0.find(x=>!x.data.ngan).dai}) và 6 tháng (dấu dai: ${!!s0.find(x=>x.data.ngan).dai})`);
 if(!s0.find(x=>!x.data.ngan).dai||s0.find(x=>x.data.ngan).dai)loi.push('dấu dai sai');
 const kill=G.die||ad.kill;if(!kill)throw new Error('không có hàm cho chết');kill(c,'thử');await sl(20);ad.closeModal();
 const dx=S().sched.filter(x=>x.ev===dai&&!x.data.ngan);const nhan=dx.map(x=>G.P?G.P(x.cid):S().people.find(p=>p.id===x.cid)).filter(Boolean);
 out.push(`2. sau khi ${c.given} mất (dead=${c.dead}): hẹn dài nằm ở ${nhan.map(p=>p.given+(p.id===c.id?' (người đã mất)':'')).join(', ')||'không ai'}`);
 if(!nhan.length||nhan.some(p=>p.id===c.id))loi.push('hẹn dài không truyền');
 const ngan=S().sched.filter(x=>x.ev===dai&&x.data.ngan);out.push(`3. hẹn ngắn: còn ${ngan.length} mục, người giữ ${ngan.map(x=>x.cid===c.id?'người đã mất':'người khác').join(', ')||'không'}`);
 if(ngan.some(x=>x.cid!==c.id))loi.push('hẹn ngắn bị truyền');
 const lg=(S().log||[]).slice(0,30).map(x=>x.m||'').find(m=>/gánh tiếp/.test(m));out.push('4. nhật ký: '+(lg||'KHÔNG THẤY'));if(!lg)loi.push('không có dòng gánh tiếp');
}catch(e){loi.push('ngoại lệ '+e.message)}
out.push('LỖI: '+(loi.length?loi.join('; '):'không'));return out.join('\n')})()
