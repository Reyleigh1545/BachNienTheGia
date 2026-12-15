// TEST d.1.5.129 (mỏi mệt chiến tranh): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-moi.js
// 1. Đang đánh mỏi tăng, khố âm và mất khu tăng nhanh hơn; hết đánh mỏi giảm. 2. Mỏi cao: lòng dân, trật tự, quân giảm mỗi tháng; thất thu mỗi năm.
// 3. Mỏi từ 75 buộc giảng hòa, bên mỏi là bên thua trong hòa ước. 4. Nguyên cớ chiến tranh nhẹ đi khi còn mỏi.
// 5. Ba hộp người nhà: mọi lựa chọn chạy, kết quả đổi thật. 6. Tự chạy 30 năm: đo mỏi, số cuộc chiến kết vì dân oán, không lỗi.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const M=document.querySelector('#modal');const txt=()=>(M.textContent||'').replace(/\s+/g,' ').trim();const MO=window.BN_MOI,D=window.D;
if(!MO)return 'KHÔNG CÓ BN_MOI';const kt=G.kt.ensure();const W=S().w;const xf=ad.xfn;
const bi=D.BORDER.findIndex(b=>b[0]==='trieu'||b[1]==='trieu');const b=D.BORDER[bi];const ke=b[0]==='trieu'?b[1]:b[0];
const khuOf=n=>Object.keys(D.PROV).filter(p=>D.PROV[p].nat===n);
const mkW=()=>{const w={id:900+W.wars.length,i:bi,a:'trieu',b:ke,why:'thử',since:S().t-20,until:S().t+400,front:[b[4],b[5]],chiem:{},gop:{},diem:0,next:S().t+999};W.wars.push(w);W.ph[bi]=3;return w};
const A=kt.n.trieu,B=kt.n[ke];const GOC=structuredClone(S());
// 1
{W.wars=[];A.moi=0;B.moi=0;A.bac=1e6;A.no=0;const w=mkW();for(let i=0;i<10;i++)MO.thang();const m1=A.moi;
 A.bac=-5000;A.no=1;const p=khuOf('trieu').find(x=>D.PROV[x].k!=='kinh');w.chiem[p]=ke;const m2a=A.moi;for(let i=0;i<10;i++)MO.thang();const m2=A.moi-m2a;
 W.wars=[];const m3a=A.moi;for(let i=0;i<10;i++)MO.thang();const m3=A.moi-m3a;
 out.push(`1. 10 tháng đánh: mỏi +${m1.toFixed(1)}; khố âm, vỡ nợ, mất một khu: +${m2.toFixed(1)}; 10 tháng hòa: ${m3.toFixed(1)}`);
 if(!(m1>=9&&m1<=11))loi.push('mỏi tăng không đúng 1/tháng');if(!(m2>m1+10))loi.push('khố âm, mất khu không làm mỏi nhanh hơn');if(!(m3<=-14))loi.push('hết đánh mỏi không giảm')}
// 2
{W.wars=[];A.moi=90;A.bac=1e6;A.no=0;A.thu=60000;const K=kt.k;const L=khuOf('trieu');const l0=L.reduce((a,p)=>a+K[p].long,0),t0=L.reduce((a,p)=>a+K[p].trat,0),q0=A.quan;
 MO.thang();A.moi=90;const l1=L.reduce((a,p)=>a+K[p].long,0),t1=L.reduce((a,p)=>a+K[p].trat,0);
 const b0=A.bac;A.moi=90;MO.nam();const mat=b0-A.bac;
 out.push(`2. mỏi 90, một tháng: lòng dân ${L.length} khu −${(l0-l1).toFixed(1)}, trật tự −${(t0-t1).toFixed(1)}, quân ${q0}→${A.quan}; một năm thất thu ${mat} lạng`);
 if(!(l0>l1&&t0>t1&&A.quan<q0))loi.push('mỏi cao không làm giảm lòng dân, trật tự, quân');if(!(mat>0))loi.push('không thất thu')}
// 3
{let ketDanOan=0,thuaDung=0,lan=0;for(let k=0;k<6;k++){W.wars=[];W.hu=[];const w=mkW();A.bac=1e6;B.bac=1e6;let t=0;
  while(W.wars.includes(w)&&t<80){A.moi=100;B.moi=10;MO.thang();t++}
  if(!W.wars.includes(w)){lan++;const tin=(W.news[0]||{}).m||'';if(/dân oán/.test(tin))ketDanOan++;const h=(W.hu||[])[W.hu.length-1];if(h&&h.thua==='trieu')thuaDung++;if(k===0)out.push('3. tin: '+tin.slice(0,240)+' · sau '+t+' tháng')}}
 out.push(`3. 6 lần ép mỏi 100: kết thúc ${lan}, vì dân oán ${ketDanOan}, Đại Nguyễn là bên thua ${thuaDung}`);
 if(lan<6||ketDanOan<6)loi.push('mỏi 100 không buộc giảng hòa');if(thuaDung<5)loi.push('bên mỏi không thành bên thua')}
// 4
{W.wars=[];A.moi=0;B.moi=0;let p0=0,p1=0;for(let k=0;k<40;k++)p0+=xf.w_cause(bi,5).p;A.moi=90;for(let k=0;k<40;k++)p1+=xf.w_cause(bi,5).p;
 out.push(`4. nguyên cớ chiến tranh trung bình: mỏi 0 → ${(p0/40).toFixed(2)}, mỏi 90 → ${(p1/40).toFixed(2)}`);if(!(p1<p0-1))loi.push('mỏi không làm nhẹ nguyên cớ')}
// 5 sự kiện
const h=S().people.find(p=>p.id===S().head);const nn=MO.nhaNat();const kHome=()=>kt.k[S().loc.p];
const goi=async(c,id,data)=>{S().queue=[];G.enqueue('ev',c.id,{ev:id,data:Object.assign({_force:1},data)});ad.nextPopup();await sl(10);return txt()};
const bam=async i=>{const bs=[...M.querySelectorAll('.choices [data-ch]')];if(!bs[i])return null;bs[i].click();await sl(10);const t=txt();ad.closeModal();return t};
{for(let i=0;i<4;i++){ad.setS(structuredClone(GOC));const W2=S().w;W2.wars=[];const w=Object.assign(mkW2(),{});S().money=5e6;S().kt.n[nn].moi=60;const hh=S().people.find(p=>p.id===S().head);
  const k0=JSON.stringify(S().kt.k[S().loc.p]),m0=S().money;const t=await goi(hh,'mm_dan_oan',{w:w.id,n:nn});if(i===0)out.push('5a. '+t.slice(0,260));const r=await bam(i);
  const doi=JSON.stringify(S().kt.k[S().loc.p])!==k0||S().money!==m0;out.push(`   #${i+1}: ${(r||'KHÔNG BẤM ĐƯỢC').slice(-170)}`);if(!r)loi.push('mm_dan_oan #'+(i+1)+' không bấm được');if(r&&/\(|\)/.test(r.replace(/\([^)]*(?:vàng|bạc|đồng)[^)]*\)/g,'')))loi.push('mm_dan_oan có ngoặc')}}
function mkW2(){const W2=S().w;const n=MO.nhaNat();const bb=D.BORDER.findIndex(x=>x[0]===n||x[1]===n);const x=D.BORDER[bb];const w={id:777,i:bb,a:n,b:x[0]===n?x[1]:x[0],why:'thử',since:S().t-30,until:S().t+400,front:[x[4],x[5]],chiem:{},gop:{},diem:0,next:S().t+999};W2.wars.push(w);return w}
// lính: dựng người đi lính có đồng đội
{for(let i=0;i<3;i++){ad.setS(structuredClone(GOC));S().w.wars=[];const w=mkW2();S().kt.n[nn].moi=70;const hh=S().people.find(p=>p.id===S().head);hh.born=S().t-24*12;ad.setJob(hh,'quan_ngu');hh.lv=1;hh.away={type:'army',p:S().loc.p,until:S().t+999};
  G.dt.dongDoi(hh);const dd=(hh.flags.doi||{}).dd||[];const m0=hh.merit||0,s0=hh.suc,j0=hh.job;const r0=dd.map(id=>(G.tie.get(id)||{}).rel);
  const t=await goi(hh,'mm_dao_ngu',{w:w.id,n:nn});if(i===0)out.push('5b. '+t.slice(0,260));const r=await bam(i);const r1=dd.map(id=>(G.tie.get(id)||{}).rel);
  out.push(`   #${i+1}: ${(r||'KHÔNG BẤM ĐƯỢC').slice(-150)} · nghề ${j0}→${hh.job}, công ${m0}→${hh.merit}, sức ${s0}→${hh.suc}, quan hệ đồng đội ${r0.join('/')}→${r1.join('/')}`);
  if(!r)loi.push('mm_dao_ngu #'+(i+1)+' không bấm được');if(JSON.stringify(r0)===JSON.stringify(r1))loi.push('mm_dao_ngu #'+(i+1)+' không đổi quan hệ đồng đội')}}
// quan ở kinh
{const kinhP=Object.keys(D.PROV).find(p=>D.PROV[p].k==='kinh'&&D.PROV[p].nat===nn);
 for(let i=0;i<3;i++){ad.setS(structuredClone(GOC));S().w.wars=[];const w=mkW2();S().kt.n[nn].moi=70;const hh=S().people.find(p=>p.id===S().head);hh.born=S().t-45*12;ad.setJob(hh,'quan');hh.lv=5;hh.seat=hh.seat||'x';
  const mo0=S().kt.n[nn].moi;const t=await goi(hh,'mm_trieu_nghi',{w:w.id,n:nn});if(i===0)out.push('5c. '+t.slice(0,240));const r=await bam(i);
  if(i===0){const hx=S().people.find(p=>p.id===S().head);const o=window.BNTG._adm.EVMAP().mm_trieu_nghi.o(hx,{w:w.id,n:nn});o[0].y(hx);out.push('   #1 thành: epHoa '+JSON.stringify(w.epHoa||null))}out.push(`   #${i+1}: ${(r||'KHÔNG BẤM ĐƯỢC').slice(-150)} · mỏi ${mo0}→${S().kt.n[nn].moi}, epHoa ${JSON.stringify(w.epHoa||null)}`);if(!r)loi.push('mm_trieu_nghi #'+(i+1)+' không bấm được')}}
// 6 tự chạy
{ad.setS(structuredClone(GOC));S().queue=[];const N0=S().w.news.length;let maxM={},ket=0,cuoc=0,seen=new Set(),lastN=null;
 for(let m=0;m<360;m++){try{ad.advance();ad.closeModal();S().queue=[]}catch(e){errs.push('advance '+e.message);break}
  for(const w of S().w.wars)seen.add(w.id);{const t=(S().w.news[0]||{});if(t!==lastN){lastN=t;if(/dân oán vì chiến tranh/.test(t.m||""))ket++}}for(const n in S().kt.n)maxM[n]=Math.max(maxM[n]||0,S().kt.n[n].moi||0)}
 out.push(`6. 30 năm: ${seen.size} cuộc chiến, ${ket} kết vì dân oán; mỏi cao nhất: ${Object.entries(maxM).map(([n,v])=>MO.tenN(n)+' '+Math.round(v)).join(', ')}`)}
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,6).join(' | '):'không'));return out.join('\n')})()
