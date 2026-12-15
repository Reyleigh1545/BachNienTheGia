// TEST d.1.5.118 (Tin 43, 74: ơn oán việc ghế có hộp riêng): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-qtv-onoan.js
// 1. Bấm việc ghế coi dân, thuế, án: NPC đổi quan hệ từ 10 thì có sổ n.qtv đúng tên việc, ghế, cách xử. 2. hookQtv đưa hộp np_qtv_on hay np_qtv_oan tới đúng người đã xử.
// 3. Mở hộp, lời kể nhắc đúng việc, bấm từng lựa chọn không lỗi. 4. Người xử đã mất thì hộp tới người khác và nói "người nhà" hay tên người cũ.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const M=document.querySelector('#modal');const txt=()=>(M.textContent||'').replace(/\s+/g,' ').trim();
const h=S().people.find(p=>p.id===S().head);Object.assign(h,{tri:90,eq:80,mi:60,vo:50,suc:90,liem:60,purse:999999});h.born=S().t-40*12;S().money=5e6;
const all=ad.tool.seats();const EV=ad.EVENTS();
const sk=all.find(x=>{const T=G.seatTm(x.k);const W=G.seatWh(x.k);return T&&T.tag==='dan'&&!T.mil&&W&&W.local});h.job='quan';ad.tool.seatForce(h,sk.k);h.job='quan';
const npL=()=>Object.values((S().np&&S().np.l)||{});
// 1
let co=null;const ids=EV.filter(e=>/^qtv_(dan|thue|an)[0-9]*$/.test(e.id)).map(e=>e.id);let bam=0;
outer:for(const id of ids){for(let i=0;i<4;i++){npL().forEach(n=>{delete n.qtv});S().queue=[];G.enqueue('ev',h.id,{ev:id,data:{}});ad.nextPopup();await sl(8);const b=M.querySelectorAll('[data-ch]');if(!b[i]){ad.closeModal();break}
  const l=b[i].textContent.trim();b[i].click();await sl(8);bam++;ad.closeModal();S().queue=[];const n=npL().find(x=>x.qtv);if(n){co={n,id,l};break outer}}}
out.push('1. bấm '+bam+' lựa chọn; '+(co?`NPC ${co.n.n} có sổ: ${JSON.stringify(co.n.qtv)}`:'KHÔNG NPC nào có sổ việc ghế'));
if(!co)loi.push('việc ghế không ghi sổ ơn oán');else{const q=co.n.qtv;if(q.who!==h.id||!q.ghe||!q.t)loi.push('sổ thiếu người, ghế hay tên việc');if(q.id!==co.id)loi.push('sổ ghi sai id việc')}
// 2, 3
if(co){const n=co.n;for(const k of ['on','oan']){n.qtv.k=k;n.qtv.da=0;n.hookT=-999;S().np.nc={y:-1,c:0};S().evLast={};S().queue=[];const ok=G.npc.hookQtv(n,k,k==='on'?'np_qtv_on':'np_qtv_oan');
  const q=S().queue.find(z=>/^np_qtv_/.test(z.ev));out.push(`2. hookQtv ${k}: ${ok?'có':'KHÔNG'} hộp, tới ${q?(q.cid===h.id?'đúng người đã xử':'người khác'):'-'}`);if(!ok||!q)loi.push('hookQtv '+k+' không ra hộp');else if(q.cid!==h.id)loi.push('hộp '+k+' không tới người đã xử');
  if(n.qtv.da!==1)loi.push('chưa đánh dấu đã dùng');
  for(let i=0;i<4;i++){S().queue=[];G.enqueue('ev',h.id,{ev:k==='on'?'np_qtv_on':'np_qtv_oan',data:{npc:n.id}});ad.nextPopup();await sl(10);const t=txt();if(i===0){out.push('   lời kể: '+t.slice(0,330));if(!t.includes(n.qtv.t))loi.push('lời kể '+k+' không nhắc tên việc');if(/undefined|NaN|\(/.test(t.replace(/\(\d[^)]*\)/g,'')))loi.push('lời kể '+k+' lỗi chữ')}
   const b=M.querySelectorAll('[data-ch]');if(!b[i]){ad.closeModal();break}const l=b[i].textContent.trim();b[i].click();await sl(10);const r=(M.querySelector('.result')||{}).textContent||'';out.push('   '+l.slice(0,50)+' → '+r.replace(/\s+/g,' ').slice(0,160));if(/undefined|NaN/.test(r))loi.push('kết quả lỗi '+l);ad.closeModal()}}
 // 4
 const con=Object.assign({},h,{id:'zz_con',given:'Thử Con',spouse:null,flags:{},seat:null,job:'nong'});con.born=S().t-25*12;S().people.push(con);const hid=h.id;n.qtv.da=0;n.qtv.k='on';n.qtv.who='zz_khong_co';
 S().queue=[];G.enqueue('ev',con.id,{ev:'np_qtv_on',data:{npc:n.id}});ad.nextPopup();await sl(10);const t4=txt();out.push('4. người xử không còn: '+t4.slice(0,220));if(!/người nhà mình năm ấy/.test(t4))loi.push('người xử không còn mà lời kể không đổi');ad.closeModal();S().people=S().people.filter(p=>p.id!=='zz_con')}
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,5).join(' | '):'không'));return out.join('\n')})()
