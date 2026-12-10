// QUÉT MỨC TIỀN SỰ KIỆN (chủ dự án 10/12, Tin 57: "một số sự kiện có tiền thì mức tiền đang bị cao hoặc thấp một cách vô lí, không phù hợp với hoàn cảnh").
// Chạy: node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html?b=0&n=3" tools/giatien.js   (b = phần thứ mấy, n = chia mấy phần; &re=^lw_ để lọc id)
// Mỗi sự kiện, mỗi lựa chọn, mỗi nhánh (f, y, n) chạy một lần trên trạng thái sạch như troi.js, đo tiền đổi (công quỹ, quỹ hộ, túi riêng).
// In mỗi sự kiện một dòng JSON: id, tên, thang tiền (ms = CHI, th = THU, phang = một giá, còn lại NHẸ), kỳ ngộ, tuổi, nghề, lời kể ngắn, các lựa chọn và tiền mỗi nhánh.
// Bậc nhà lúc đo ghi ở dòng KQ (hs = hệ số CHI lúc đo); tools/giatien-loc.js đổi ra giá ở từng bậc và lọc chỗ lệch.
(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(100);
const Q=new URLSearchParams(location.search);const B=+(Q.get('b')||0),NB=+(Q.get('n')||1);
const GOC=structuredClone(G.S());const E=ad.EVENTS();const mine=E.filter((e,i)=>i%NB===B).filter(e=>!Q.get('re')||new RegExp(Q.get('re')).test(e.id));
const tien=()=>{const S=G.S();const L=S.people.filter(p=>p.dead==null&&G.inClan(p));return (S.money||0)+Object.values(S.hh||{}).reduce((a,x)=>a+(x.money||0),0)+L.reduce((a,p)=>a+(+p.purse||0),0)};
const NH=['f','y','n'];const out=[];let chay=0,loi=0;const t0=Date.now();let hs=null;
const txt=v=>String(v==null?'':v).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
for(const e of mine){if(Date.now()-t0>560000){out.push('HẾT GIỜ ở '+e.id);break}
 const ro=[];let x0='',dk=true;
 for(let oi=0;oi<8;oi++){let thieu=false;const r={l:'',d:{},an:false};
  for(const br of NH){
   ad.setS(structuredClone(GOC));ad.closeModal();const S=G.S();S.t=700;S.money=5e6;S.queue=[];S.sched=[];S.war=null;S.np=S.np||{n:0,l:{}};
   const h=S.people.find(p=>p.id===S.head);Object.assign(h,{born:S.t-((e.age&&e.age[0]+Math.min(12,(e.age[1]-e.age[0])/2))||36)*12,job:((e.job&&window.D.JOBS[e.job[0]])?e.job[0]:'none'),lv:e.lv||2,g:e.g||'nam',suc:80,tam:55,m:60,tri:75,vo:70,mi:65,eq:70,fame:200,purse:50000,flags:{},seen:{},away:null});
   if(hs==null)hs=G.mm(1)/60;
   let d={},o,opt;try{if(oi===0&&br==='f'&&typeof e.c==='function'&&!e.c(h,d))dk=false;const xx=typeof e.x==='function'?e.x(h,d):e.x;if(oi===0&&br==='f')x0=txt(xx).slice(0,160);o=typeof e.o==='function'?e.o(h,d):e.o}catch(err){thieu=true;break}
   if(!Array.isArray(o)||oi>=o.length){thieu=true;break}opt=o[oi];if(!opt)break;r.l=txt(opt.l).slice(0,70);r.s=txt(opt.s).slice(0,50);
   if(typeof opt[br]!=='function')continue;
   try{if(typeof opt.c==='function'&&!opt.c(h,d)){r.an=true;continue}}catch(err){r.an=true;continue}
   const a=tien();chay++;let kq='';try{kq=opt[br](h,d)}catch(err){loi++;continue}ad.closeModal();const dt=Math.round(tien()-a);r.d[br]=dt;if(dt)r['k'+br]=txt(kq).slice(0,110)}
  if(thieu)break;if(r.l)ro.push(r)}
 if(!ro.some(r=>Object.values(r.d).some(v=>Math.abs(v)>=1)))continue;
 out.push('EV::'+JSON.stringify({id:e.id,t:txt(e.t),k:e.k||'',ms:!!e.ms,th:!!e.th,phang:!!e.phang,ky:!!e.ky,age:e.age||null,job:e.job||null,dk,x:x0,o:ro}))}
return 'KQ::'+JSON.stringify({b:B,n:NB,sk:mine.length,chay,loi,hs,giay:Math.round((Date.now()-t0)/1000)})+'\n'+out.join('\n')})()
