// QUÉT LỰA CHỌN TRỘI (chủ dự án 9/12, Tin 49: "Lựa chọn không có đáp án hiển nhiên ... Có thể viết một công cụ quét lựa chọn lợi hơn mọi mặt như đã làm với kqthat").
// Chạy: node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html?b=0&n=1" tools/troi.js   (thêm &re=^lw_ để lọc id, &m=60 số dòng in mỗi loại)
// Mỗi sự kiện, mỗi lựa chọn, mỗi nhánh (f, y, n, yy, nn) chạy trên trạng thái sạch như kqthat; đo thay đổi theo 9 mặt:
//   tien (công quỹ, quỹ hộ, túi riêng), danh (danh vọng người trong họ và danh vọng gia tộc), nguoi (số người còn trong họ),
//   quanhe (quan hệ, ơn, oán với NPC và họ khác), suc (sức khỏe), nang (trí, võ, mị, EQ, thông thạo), tam (tâm trạng),
//   thinh (hưng thịnh), on (ổn định, uy gia pháp), gio (thời gian: tháng bận, người đi xa).
// Lựa chọn A TRỘI lựa chọn B khi nhánh tệ nhất của A không kém nhánh tốt nhất của B ở mọi mặt và hơn ở ít nhất một mặt (bỏ qua xác suất: chỉ bắt chỗ chắc chắn).
// Hậu ẩn: mọi trạng thái khác 9 mặt (cờ người, ký ức, nghề, phẩm, liêm, công, tước, cốt truyện, NPC, thế lực, thế giới…) ghi thành tập "chỗ đổi";
// hai lựa chọn chỉ đem so khi tập chỗ đổi ẩn (cả giá trị sau khi đổi) của mọi nhánh giống nhau (khác nhau là mỗi bên một hậu, không gọi là trội).
// Lựa chọn có hẹn việc sau, có vụ án hay hộp mới trong hàng đợi thì không đem so (hậu quả chưa biết), đếm riêng là "có hậu".
// Mỗi nhánh chạy LAP lần (mặc định 3, &lap=) để gặp cả may rủi bên trong nhánh. Tác dụng tính cách ghi trên lựa chọn (ax) tính là hậu ẩn.
// Sự kiện có điều kiện c mà gia chủ dựng sẵn không thỏa vẫn quét nhưng dòng in có ghi chú (đếm khongdk): kết quả có thể lệch, phải đọc mã.
// Sự kiện có arc (hay id pm_*) thì mở cốt truyện ấy trước mỗi lần chạy để biến ẩn của cốt truyện đo được; mở không được thì ghi chú.
// Cờ: TROI = có lựa chọn trội; KHONGGIA = sự kiện có lựa chọn chỉ được không mất ở mọi nhánh, trong khi mọi lựa chọn khác đều mất gì đó (đáp án hiển nhiên mềm).
(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(100);
const Q=new URLSearchParams(location.search);const B=+(Q.get('b')||0),NB=+(Q.get('n')||1),MAXIN=+(Q.get('m')||60);
const GOC=structuredClone(G.S());const E=ad.EVENTS();const mine=E.filter((e,i)=>i%NB===B).filter(e=>!Q.get('re')||new RegExp(Q.get('re')).test(e.id));
const LAP=+(Q.get('lap')||3);
const MAT=['tien','danh','nguoi','quanhe','suc','nang','tam','thinh','on','gio'];
/* ngưỡng coi là "đổi": nhỏ hơn thì coi như bằng (tiền tính theo đồng) */
const NG={tien:30,danh:1,nguoi:0.5,quanhe:1,suc:1,nang:1,tam:1,thinh:1,on:1,gio:0.5};
const vec=()=>{const S=G.S();const L=S.people.filter(p=>p.dead==null&&G.inClan(p));const sum=f=>L.reduce((a,p)=>a+(+f(p)||0),0);
 let qh=0;Object.values((S.np&&S.np.l)||{}).forEach(n=>{qh+=(n.rel||0)+(n.on||0)*2-(n.oan||0)*2});
 const hs=S.houses||S.ho||null;if(hs&&typeof hs==='object')Object.values(hs).forEach(h=>{if(h&&typeof h.rel==='number')qh+=h.rel});
 return {tien:(S.money||0)+Object.values(S.hh||{}).reduce((a,x)=>a+(x.money||0),0)+sum(p=>p.purse),
  danh:sum(p=>p.fame)+(S.fame||0)*3,nguoi:L.length,quanhe:qh,suc:sum(p=>p.suc),nang:sum(p=>(p.tri||0)+(p.vo||0)+(p.mi||0)+(p.eq||0)+(p.m||0)),
  tam:sum(p=>p.tam),thinh:(S.hung||0),on:(S.on||0)+(S.uy??50),gio:-sum(p=>Math.max(0,(p.busyUntil||0)-S.t))-L.filter(p=>p.away).length*6,
  _q:S.queue.length,_sc:(S.sched||[]).length}};
/* trạng thái ẩn: mỗi chỗ một chuỗi, so trước sau ra tập chỗ đổi */
const BOQUA=new Set(['t','money','fame','hung','on','uy','people','log','queue','sched','cool','lastNet','evl','evn','hh','np','newPages','pages','tierSeen']);
const PDO=new Set(['fame','tri','vo','mi','eq','m','suc','tam','purse','busyUntil','seen','cap']);
const an=()=>{const S=G.S();const r={};
 for(const k in S){if(BOQUA.has(k))continue;try{r['S.'+k]=JSON.stringify(S[k])}catch(x){}}
 for(const p of S.people){for(const k in p){if(PDO.has(k))continue;if(k==='flags'||k==='mm'){const o=p[k]||{};for(const f in o)r['p.'+k+'.'+f]=JSON.stringify(o[f]);continue}r['p.'+k]=(r['p.'+k]||'')+'|'+p.id+':'+JSON.stringify(p[k])}}
 const L=(S.np&&S.np.l)||{};for(const id in L){const n=L[id];for(const k in n){if(k==='rel'||k==='on'||k==='oan')continue;r['np.'+k]=(r['np.'+k]||'')+'|'+id+':'+JSON.stringify(n[k])}}
 return r};
/* chỗ đổi kèm giá trị sau (băm ngắn): cùng chỗ mà khác giá trị (ví dụ tính cách đổi theo hai hướng) là khác hậu */
const bam=t=>{let h=0;t=String(t);for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return (h>>>0).toString(36)};
const anDoi=(a,b)=>{const ks=new Set([...Object.keys(a),...Object.keys(b)]);const d=[];ks.forEach(k=>{if(a[k]!==b[k])d.push(k+'='+bam(b[k]))});return d.sort().join(',')};
const hieu=(a,b)=>{const d={};MAT.forEach(k=>d[k]=b[k]-a[k]);return d};
const gon=d=>MAT.filter(k=>Math.abs(d[k])>=NG[k]).map(k=>k+(d[k]>0?'+':'')+(k==='tien'?Math.round(d[k]):Math.round(d[k]*10)/10)).join(' ')||'không đổi';
const out=[],tk={TROI:0,KHONGGIA:0,COHAU:0,SOSANH:0,khongdk:0};let chay=0,loi=0;const t0=Date.now();const NH=['f','y','n','yy','nn'];
const dongIn=(c,s)=>{tk[c+'_in']=(tk[c+'_in']||0)+1;if(tk[c+'_in']<=MAXIN)out.push(s)};
for(const e of mine){if(Date.now()-t0>540000){out.push('HẾT GIỜ ở '+e.id);break}
 const KQ=[]; /* mỗi lựa chọn: {l, nh:[vector], hau} */let boQua=false;const arcId=e.arc||(/^pm_/.test(e.id)?'pm':null);
 for(let oi=0;oi<8;oi++){let thieu=false;const ro={l:'',nh:[],hau:false,an:false,ad:new Set()};
  nhanh:for(const br of NH)for(let lap=0;lap<LAP;lap++){
   ad.setS(structuredClone(GOC));ad.closeModal();const S=G.S();S.t=700;S.money=5e6;S.fame=3000;S.queue=[];S.sched=[];S.war=null;S.np=S.np||{n:0,l:{}};
   const h=S.people.find(p=>p.id===S.head);Object.assign(h,{born:S.t-((e.age&&e.age[0]+Math.min(12,(e.age[1]-e.age[0])/2))||36)*12,job:((e.job&&window.D.JOBS[e.job[0]])?e.job[0]:'none'),lv:e.lv||2,g:e.g||'nam',suc:80,tam:55,m:60,tri:75,vo:70,mi:65,eq:70,fame:200,purse:50000,flags:{},seen:{},away:null});if(h.job==='quan')h.lv=3;
   if(arcId&&G.arc&&!G.arc.get(arcId)){try{G.arc.start(arcId)}catch(x){}S.queue=[];S.sched=[]}
   let d={},o,opt,kq;try{if(oi===0&&br==='f'&&lap===0&&typeof e.c==='function'&&!e.c(h,d)){boQua=true}if(typeof e.x==='function')e.x(h,d);o=typeof e.o==='function'?e.o(h,d):e.o}catch(x){break nhanh}
   if(!Array.isArray(o)||oi>=o.length){thieu=true;break nhanh}opt=o[oi];if(!opt)continue;ro.l=String(opt.l||'').replace(/<[^>]+>/g,'').slice(0,60);if(typeof opt[br]!=='function')break;
   if(opt.go){ro.hau=true;continue}
   try{if(typeof opt.c==='function'&&!opt.c(h,d)){ro.an=true;continue}}catch(x){ro.an=true;continue}
   if(typeof opt[br]!=='function')continue;
   const a=vec(),aa=an();chay++;
   try{kq=opt[br](h,d)}catch(x){loi++;continue}
   ad.closeModal();const b=vec();ro.nh.push(hieu(a,b));ro.ad.add(anDoi(aa,an())+(opt.ax?'|ax='+JSON.stringify(opt.ax):''));if(b._q!==a._q||b._sc!==a._sc)ro.hau=true}
  if(thieu)break;if(ro.l)KQ.push(ro)}
 if(boQua)tk.khongdk++;const arcTat=!!(arcId&&!(G.S().arcs&&G.S().arcs[arcId]));if(arcTat)tk.arcTat=(tk.arcTat||0)+1;const dk=(boQua?' (gia chủ thử không thỏa điều kiện sự kiện)':'')+(arcTat?' (cốt truyện chưa mở: biến ẩn của cốt truyện không đo được, phải đọc mã)':'');
 const so=KQ.filter(r=>!r.an&&r.nh.length);if(so.length<2)continue;
 if(so.some(r=>r.hau))tk.COHAU++;
 const cmp=so.filter(r=>!r.hau);if(cmp.length<2)continue;tk.SOSANH++;
 const lo=r=>{const v={};MAT.forEach(k=>v[k]=Math.min(...r.nh.map(x=>x[k])));return v},hi=r=>{const v={};MAT.forEach(k=>v[k]=Math.max(...r.nh.map(x=>x[k])));return v};
 const cungAn=(A,Bo)=>{const x=[...A.ad].sort().join(';'),y=[...Bo.ad].sort().join(';');return A.ad.size===1&&Bo.ad.size===1&&x===y};let khacAn=0;
 const troi=[];for(const A of cmp)for(const Bo of cmp){if(A===Bo)continue;if(!cungAn(A,Bo)){khacAn++;continue}const a=lo(A),b=hi(Bo);let hon=false,kem=false;
   for(const k of MAT){if(a[k]<b[k]-NG[k]/2)kem=true;else if(a[k]>b[k]+NG[k]/2)hon=true}if(hon&&!kem)troi.push([A,Bo])}
 if(troi.length){tk.TROI++;const [A,Bo]=troi[0];dongIn('TROI',`TROI | ${e.id} | "${A.l}" [${A.nh.map(gon).join(' / ')}] trội "${Bo.l}" [${Bo.nh.map(gon).join(' / ')}]${troi.length>1?` (+${troi.length-1} cặp)`:''}${dk}`)}
 /* đáp án hiển nhiên mềm: một lựa chọn không mất gì ở mọi nhánh mà được ít nhất một mặt; mọi lựa chọn khác (kể cả có hậu) đều có nhánh mất */
 const mat=r=>r.nh.some(x=>MAT.some(k=>x[k]<=-NG[k]));const duoc=r=>r.nh.some(x=>MAT.some(k=>x[k]>=NG[k]));
 const sach=cmp.filter(r=>!mat(r)&&duoc(r));
 if(!troi.length&&sach.length===1&&so.filter(r=>r!==sach[0]).every(r=>mat(r))){tk.KHONGGIA++;dongIn('KHONGGIA',`KHONGGIA | ${e.id} | "${sach[0].l}" [${sach[0].nh.map(gon).join(' / ')}]; còn lại: ${so.filter(r=>r!==sach[0]).map(r=>'"'+r.l.slice(0,30)+'" ['+r.nh.map(gon).join(' / ')+']').join('; ').slice(0,260)}${dk}`)}
}
return 'KQ::'+JSON.stringify({b:B,n:NB,sk:mine.length,chay,loi,dem:Object.fromEntries(Object.entries(tk).filter(([k])=>!/_in$/.test(k))),giay:Math.round((Date.now()-t0)/1000)})+'\n'+out.join('\n')})()
