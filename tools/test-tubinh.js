// TEST d.1.5.131 (tù binh và gián điệp): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-tubinh.js
// 1. Tù binh cả nước: bắt dần, trừ quân; hết chiến tranh đổi tù, chuộc phần dư. 2. Người nhà bị bắt thay vì tử trận (khoảng 40%), việc hẹn đúng.
// 3. Trong ngục: không bổng, không lập công, không gặp chuyện quân thường; hết chiến tranh được đổi về. 4. Sáu hộp: mọi lựa chọn đổi thật.
// 5. Mạng gián điệp lớn theo thù, bị bắt có tin, cộng sức trong chiến tranh. 6. Gián điệp thật bị lộ thành án Thông địch. 7. Tự chạy 40 năm không lỗi.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const M=document.querySelector('#modal');const txt=()=>(M.textContent||'').replace(/\s+/g,' ').trim();const TB=window.BN_TB,GD=window.BN_GD,D=window.D;
if(!TB||!GD)return 'KHÔNG CÓ BN_TB/BN_GD';G.kt.ensure();const xf=ad.xfn;
const h0=S().people.find(p=>p.id===S().head);h0.born=S().t-40*12;const sp0=G.mkSpouse(h0,true);S().queue=[];
const GOC=structuredClone(S());const B=D.BORDER;
const reset=()=>{ad.setS(structuredClone(GOC));ad.closeModal();const W=S().w;W.wars=[];W.gd={};W.lm=[];S().queue=[];S().sched=[];S().war=null;return W};
const nn=()=>TB.nhaNat();
const mkW=(a,b,i)=>{const W=S().w;const w={id:700+W.wars.length,i,a,b,why:'thử',since:S().t,until:S().t+400,front:[B[i][4],B[i][5]],chiem:{},gop:{},diem:0,next:S().t+999};W.wars.push(w);W.ph[i]=3;return w};
const linh=()=>{const h=S().people.find(p=>p.id===S().head);const c=S().people.find(p=>p.id===h.spouse);c.born=S().t-24*12;ad.setJob(c,'quan_ngu');c.away={type:'army',p:S().loc.p};c.lv=2;c.merit=0;c.suc=80;delete c.flags.tuBinh;delete c.flags.gdThat;delete c.flags.gdGia;return c};
const bi=B.findIndex(b=>b[0]===GOC.kt&&0)>=0?0:B.findIndex(b=>b[0]===TB.nhaNat()||b[1]===TB.nhaNat());
const homeWar=()=>{const n=nn();const b=B[bi];const w=mkW(b[0]===n?b[1]:b[0],n,bi);S().war={n:'thử',wid:w.id,enemy:w.a,front:w.front,since:S().t,until:w.until,near:2};return w};
// 1
{reset();const w=homeWar();const qa0=S().kt.n[w.a].quan,qb0=S().kt.n[w.b].quan;for(let k=0;k<24;k++)TB.thang();const tb=Object.assign({},w.tb);
 const qa1=S().kt.n[w.a].quan,qb1=S().kt.n[w.b].quan;w.tb[w.b]+=200;w.diem=-40;const kb0=S().kt.n[w.a].bac;xf.w_endWar(w,'thử');const tin=S().w.news.slice(0,4).map(x=>x.m).join(' | ');
 out.push(`1. 24 tháng: giữ tù ${JSON.stringify(tb)}; quân ${qa0}→${qa1}, ${qb0}→${qb1}; sau hòa: quân ${S().kt.n[w.a].quan}, ${S().kt.n[w.b].quan}; khố ${TB.tenN(w.a)} ${Math.round(kb0)}→${Math.round(S().kt.n[w.a].bac)}\n   tin: ${tin.slice(0,300)}`);
 if(!(tb[w.a]>0&&tb[w.b]>0))loi.push('không bắt tù binh');if(!(qa1<qa0))loi.push('bắt tù không trừ quân');if(!/đổi \d+ tù binh/.test(tin))loi.push('không có tin đổi tù')}
// 2
{let bat=0,chet=0;for(let k=0;k<60;k++){reset();homeWar();const c=linh();const r=TB.bat(c);if(r)bat++;}
 reset();homeWar();let c=linh();while(!TB.bat(c)){}const sch=S().sched.filter(x=>x.cid===c.id||x.cid===S().head).map(x=>x.ev);
 out.push(`2. 60 lần tử trận lúc chiến sự: ${bat} lần thành bị bắt; hẹn: ${sch.join(', ')}; dòng trạng thái: ${(G.awayText||ad.xfn.awayText||(()=>''))(c)}`);
 if(bat<12||bat>36)loi.push('tỉ lệ bị bắt lệch 40%');if(!sch.includes('tbb_giam')||!sch.includes('tbb_chuoc'))loi.push('thiếu hẹn tbb_giam hay tbb_chuoc')}
// 3
{reset();const w=homeWar();const c=linh();TB.bat(c)||TB.bat(c)||TB.bat(c)||TB.bat(c)||TB.bat(c)||TB.bat(c)||(c.flags.tuBinh={n:w.a,t:S().t,w:w.id,khai:0,giu:0});
 const m0=c.merit,s0=c.suc,p0=c.purse||0;const ev=ad.EVENTS().find(e=>[].concat(e.job||[]).includes('quan_ngu')&&!e.tb&&!e.fixed);const it={ev:ev.id,data:{}};
 const chan=G.dt?G.dt.chan(c,ev,it):'?';const chanTb=G.dt?G.dt.chan(c,ad.EVMAP().tbb_giam,{ev:'tbb_giam',data:{}}):'?';
 for(let k=0;k<12;k++){ad.advance();ad.closeModal();S().queue=[]}
 out.push(`3. trong ngục 12 tháng: công ${m0.toFixed(1)}→${c.merit.toFixed(1)}, sức ${s0.toFixed(0)}→${(c.suc||0).toFixed(0)}, túi ${p0}→${c.purse||0}; chuyện quân thường: ${chan}, chuyện trong ngục: ${chanTb}; còn bị giam: ${!!c.flags.tuBinh}, chết: ${c.dead!=null}`);
 if(c.dead==null&&c.flags.tuBinh){if(c.merit>m0+0.01)loi.push('tù binh vẫn lập công');if((c.purse||0)>p0+1)loi.push('tù binh vẫn có bổng')}
 if(chan==='qua')loi.push('tù binh vẫn gặp chuyện quân thường');if(c.dead==null&&c.flags.tuBinh&&c.suc>s0+3)loi.push('tù binh vẫn hồi sức');if(chanTb!=='qua')loi.push('tù binh không gặp chuyện trong ngục');
 if(c.dead==null&&c.flags.tuBinh){S().w.wars=S().w.wars.filter(x=>x!==w);TB.giam(c);out.push('   chiến tranh biến mất: còn bị giam '+!!c.flags.tuBinh);if(c.flags.tuBinh)loi.push('hết chiến tranh không thả')}}
// 4
const goi=async(c,id,data)=>{S().queue=[];G.enqueue('ev',c.id,{ev:id,data:Object.assign({_force:1},data)});ad.nextPopup();await sl(10);return txt()};
const bam=async i=>{const bs=[...M.querySelectorAll('.choices [data-ch]')];if(!bs[i])return null;bs[i].click();await sl(10);const t=txt();ad.closeModal();return t};
const ngoac=t=>/\(|\)/.test((t||'').replace(/\([^)]*(?:vàng|bạc|đồng|lạng|quan)[^)]*\)/g,''));
const camTu=()=>{reset();const w=homeWar();const c=linh();c.flags.tuBinh={n:w.a,t:S().t,w:w.id,khai:0,giu:0};return {w,c}};
async function thu(id,so,dung,kiem){for(let i=0;i<so;i++){const z=dung();const t=await goi(z.ai,id,z.data||{});if(i===0)out.push(`4. ${id}: `+t.slice(0,260));const r=await bam(i);const k=kiem(z,i);
  out.push(`   #${i+1}: ${(r||'KHÔNG BẤM ĐƯỢC').slice(-150)} · ${k}`);if(!r)loi.push(id+' #'+(i+1)+' không bấm được');if(r&&ngoac(r))loi.push(id+' có ngoặc')}}
await thu('tbb_giam',4,()=>{const z=camTu();z.ai=z.c;return z},(z,i)=>`giam ${!!z.c.flags.tuBinh}, khai ${z.c.flags.tuBinh?z.c.flags.tuBinh.khai:'-'}, mạng địch ${GD.lv(z.w.a,nn()).toFixed(0)}`);
await thu('tbb_chieu_du',3,()=>{const z=camTu();const n=G.tie.ensure(z.c,{key:'thu:'+Math.random(),vai:'quan',nghe:'viên quan coi tù binh',g:'nam',age:40,tier:4,noHouse:1});z.ai=z.c;z.data={npc:n.id};return z},(z,i)=>`giam ${!!z.c.flags.tuBinh}, gdThat ${!!z.c.flags.gdThat}, hẹn hai mang ${S().sched.some(x=>x.ev==='gdi_hai_mang')}`);
const chuoc=[];for(let i=0;i<4;i++){const t0=await (async()=>{const z=camTu();const h=S().people.find(p=>p.id===S().head);h.vo=120;h.born=S().t-30*12;S().money=1e7;
  const k=S().people.find(p=>p.id!==h.id&&p.id!==z.c.id);if(k)k.away=null;
  const t=await goi(h,'tbb_chuoc',{tu:z.c.id});if(i===0)out.push('4. tbb_chuoc: '+t.slice(0,240));const q0=S().money;const r=await bam(i);out.push(`   #${i+1}: ${(r||'KHÔNG BẤM ĐƯỢC').slice(-150)} · giam ${!!z.c.flags.tuBinh}, uu ${z.c.flags.tuBinh&&z.c.flags.tuBinh.uu}, quỹ ${Math.round(q0-S().money)}`);return r})();if(!t0&&i<3)loi.push('tbb_chuoc #'+(i+1)+' không bấm được')}
await thu('gdi_hai_mang',4,()=>{reset();const c=linh();return {ai:c,c,data:{n:B[bi][0]===nn()?B[bi][1]:B[bi][0]}}},(z,i)=>`gdThat ${!!z.c.flags.gdThat}, gdGia ${!!z.c.flags.gdGia}`);
for(const that of [1,0])await thu('gdi_bat_gian',3,()=>{reset();const h=S().people.find(p=>p.id===S().head);ad.setJob(h,'nhadich');const n=G.tie.ensure(h,{key:'gdb:'+Math.random(),vai:'quen',nghe:'người buôn vải',g:'nam',age:35,tier:2});const z={ai:h,c:h,data:{n:B[bi][0]===nn()?B[bi][1]:B[bi][0],npc:n.id,that}};GD.doi(z.data.n,nn(),50);z.m0=50;return z},(z,i)=>`kẻ ấy ${that?'là gián điệp':'vô can'}, mạng địch 50→${GD.lv(z.data.n,nn()).toFixed(0)}`);
await thu('gdi_moi_chao',4,()=>{reset();const h=S().people.find(p=>p.id===S().head);ad.setJob(h,'hangrong');const n=G.tie.ensure(h,{key:'gdm:'+Math.random(),vai:'quen',nghe:'khách buôn',g:'nam',age:35,tier:3,noHouse:1});const z={ai:h,c:h,data:{n:B[bi][0]===nn()?B[bi][1]:B[bi][0],npc:n.id}};GD.doi(z.data.n,nn(),50);return z},(z,i)=>`gdThat ${!!z.c.flags.gdThat}, mạng địch 50→${GD.lv(z.data.n,nn()).toFixed(0)}`);
// 5
{const W=reset();for(const i in W.ten)W.ten[i]=60;for(let k=0;k<120;k++)GD.thang();const L=Object.entries(S().w.gd).sort((a,b)=>b[1]-a[1]);const tin=S().w.news.filter(x=>/gián điệp/.test(x.m)).length;
 const w=mkW(B[0][0],B[0][1],0);S().w.gd[B[0][0]+'>'+B[0][1]]=80;S().w.gd[B[0][1]+'>'+B[0][0]]=5;const s1=window.BN_CT.suc(B[0][0],w,null,false);S().w.gd[B[0][0]+'>'+B[0][1]]=5;const s0=window.BN_CT.suc(B[0][0],w,null,false);
 out.push(`5. 10 năm căng thẳng 60: ${L.length} mạng, cao nhất ${L.slice(0,3).map(x=>x[0]+' '+x[1].toFixed(0)).join(', ')}; ${tin} tin bắt gián điệp; sức khi mạng hơn 75: ${s0.toFixed(1)}→${s1.toFixed(1)}`);
 if(!L.length||L[0][1]<20)loi.push('mạng gián điệp không lớn');if(!tin)loi.push('không có tin bắt gián điệp');if(!(s1>s0+3))loi.push('mạng gián điệp không cộng sức')}
// 6
{let an=0;for(let k=0;k<10;k++){reset();const h=S().people.find(p=>p.id===S().head);h.flags.gdThat={n:'x',t:S().t};for(let y=0;y<30&&h.flags.gdThat;y++)GD.nam();if(S().queue.some(q=>JSON.stringify(q).includes('thong_dich')))an++}
 out.push(`6. gián điệp thật 30 năm: ${an}/10 lần thành án Thông địch`);if(an<7)loi.push('gián điệp thật ít bị lộ')}
// 7
{ad.setS(structuredClone(GOC));S().queue=[];linh();let bat=0,tha=0,an=0,gdTin=0,last=null;const lg0=new Set();
 for(let m=0;m<480;m++){try{ad.advance();ad.closeModal();S().queue=[]}catch(e){errs.push('advance '+e.message);break}
  for(const p of S().people)if(p.flags&&p.flags.tuBinh&&!lg0.has(p.id+':'+p.flags.tuBinh.t)){lg0.add(p.id+':'+p.flags.tuBinh.t);bat++}
  const t=S().w.news[0];if(t&&t!==last){last=t;if(/gián điệp/.test(t.m||''))gdTin++}}
 const tb=Object.entries(S().w.gd||{}).filter(x=>x[1]>=20).length;out.push(`7. 40 năm: ${bat} lần người nhà bị bắt, ${gdTin} tin bắt gián điệp, ${tb} mạng từ 20`)}
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,6).join(' | '):'không'));return out.join('\n')})()
