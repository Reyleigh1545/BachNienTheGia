// TEST d.1.5.117 (Tin 43: thế gia chen cả ghế trống lẫn ghế người cũ cáo lão): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-thegia-cao-lao.js
// Đặt người nhà vào ghế bậc thấp; mọi ghế bậc trên có người già 65 tuổi giữ; ứng viên thế gia gắn sẵn; ép xúc xắc thắng; deBat phải để người cũ cáo lão rồi người thế gia ngồi ghế.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const h=S().people.find(p=>p.id===S().head);Object.assign(h,{tri:90,eq:75,mi:60,vo:60,suc:90,liem:60,purse:999999,m:90});h.born=S().t-40*12;h.flags=h.flags||{};
const X=BN_WQ.X;const all=ad.tool.seats();const HD=X.EC.HOUSE_DEF||[];
const st0=all.find(x=>{const T=G.seatTm(x.k);const W=G.seatWh(x.k);return T&&!T.mil&&T.tag==='dan'&&(T.r||0)===2&&W&&W.local});
const chay=(huu,ep)=>{h.job='quan';ad.tool.seatForce(h,st0.k);h.job='quan';S().queue=[];const tb=X.EC.bacOf(h)+1;
  for(const x of all){const T=G.seatTm(x.k);if(!T||T.mil||(T.r*2+T.sg)!==tb)continue;const st=X.EC.offState(x.k);if(!st||st.holder)continue;
    if(huu)Object.assign(st,{vac:false,n:'Lão Quan '+x.k.slice(-3),age:65,ab:40});else{st.vac=true}
    const W=G.seatWh(x.k);const hd=HD.find(z=>z.p&&X.EC.PROV&&X.EC.PROV[z.p]&&X.EC.PROV[W.p]&&X.EC.PROV[z.p].nat===X.EC.PROV[W.p].nat)||HD[0];st.cd=[{n:hd.sur+' Thử',age:40,ab:200,house:hd.id}];const hs=X.EC.house(hd.id);if(hs)hs.rel=0}
  const n0=S().log.length;const r0=Math.random;if(ep)Math.random=()=>0.01;let er='';try{G.kc.deBat(h,null)}catch(e){er=e.message}Math.random=r0;
  const moi=S().log.slice(0,S().log.length-n0).map(z=>(z.m||'').replace(/<[^>]*>/g,'')).join(' | ');const q=S().queue.find(z=>z.ev==='qt_debat');S().queue=[];return {moi,er,q}};
{const r=chay(true,true);out.push('1. ghế bậc trên có người già, thế gia thắng: '+r.moi.slice(0,300));if(r.er)loi.push('deBat lỗi '+r.er);
 if(!/cáo lão|nhường ghế/.test(r.moi))loi.push('người cũ không rời ghế');if(!/Thử, người của/.test(r.moi))loi.push('người thế gia không được chọn ở ghế người cũ');
 const k=all.find(x=>{const st=X.EC.offState(x.k);return st&&/Thử$/.test(st.n||'')&&!st.vac});out.push('   ghế người thế gia ngồi: '+(k?ad.tool.seatName(k.k):'không có'));if(!k)loi.push('không ghế nào có người thế gia ngồi')}
{const r=chay(false,true);out.push('2. ghế bậc trên trống, thế gia thắng: '+r.moi.slice(0,200));if(!/người của .* Gia/.test(r.moi))loi.push('ghế trống: thế gia không chen');if(/cáo lão/.test(r.moi))loi.push('ghế trống mà có người cáo lão')}
{const r=chay(true,false);const r0=Math.random;out.push('3. ghế có người già, không ép xúc xắc: '+(r.moi||'(không dòng nhật ký)').slice(0,200)+(r.q?' · có hộp Đề bạt':''))}
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,5).join(' | '):'không'));return out.join('\n')})()
