// TEST d.1.5.115 (Tin 69): hộp Việc của chức chọn việc trọng tâm theo loại ghế.
// node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-trongtam.js
// 1. Mỗi loại ghế (dan, thue, an, hoc, giam, kinh): mở qt_viec, đếm lựa chọn, bấm từng hướng, kết quả có chữ, không lỗi; khu thật có đổi.
// 2. Liêm dưới 40 thì có thêm hướng nhận lễ, liêm cao thì không.
// 3. Năm sau không hiện hộp mà làm theo hướng đã chọn (khu đổi tiếp), nhật ký khảo công ghi tên hướng.
// 4. Hướng có danh sách việc hay gặp thì việc ghế hẹn ra thuộc danh sách ấy nhiều hơn.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const txt=()=>{const M=document.querySelector('#modal');return M?(M.textContent||'').replace(/\s+/g,' ').trim():''};
const btns=()=>{const M=document.querySelector('#modal');return M?[...M.querySelectorAll('.choices button:not(:disabled), .choices .btn:not(:disabled)')]:[]};
const h=S().people.find(p=>p.id===S().head);Object.assign(h,{tri:85,eq:75,mi:60,vo:50,suc:90,liem:60,purse:999999});h.born=S().t-38*12;
const all=ad.tool.seats();const kq=G.kc;
const khu=()=>{const W=G.seatWh(h.seat);const kt=G.kt.ensure();return W&&W.local&&kt.k[W.p]?Object.assign({},kt.k[W.p]):null};
for(const tg of ['dan','thue','an','hoc','giam','kinh']){const sk=all.find(x=>{const T=G.seatTm(x.k);const W=G.seatWh(x.k);return T&&T.tag===tg&&!T.mil&&W&&W.local})||all.find(x=>{const T=G.seatTm(x.k);return T&&T.tag===tg&&!T.mil});
  if(!sk){loi.push(tg+' không có ghế');continue}ad.tool.seatForce(h,sk.k);h.liem=60;
  const ds=kq.trongDS(G.seatTm(h.seat),h);let n=0;
  for(let i=0;i<ds.length;i++){S().queue=[];G.enqueue('ev',h.id,{ev:'qt_viec',data:{}});ad.nextPopup();await sl(10);const t=txt();if(!t){loi.push(tg+' không hiện hộp');break}
    const b=btns();if(b.length!==ds.length)loi.push(`${tg}: hộp có ${b.length} lựa chọn, bảng có ${ds.length}`);if(!b[i])break;const l=b[i].textContent.trim();const k0=khu();b[i].click();await sl(10);const k=txt();n++;
    if(/undefined|NaN|\[object/.test(k))loi.push(tg+' kết quả lỗi: '+k.slice(-150));if(h.flags.qtCach!==ds[i].k)loi.push(tg+' không lưu hướng '+ds[i].k);
    const k1=khu();const doi=k0&&k1?['long','trat','thuy','thinh'].filter(f=>k0[f]!==k1[f]).map(f=>f+' '+k0[f]+'→'+k1[f]).join(', '):'(ghế không có khu)';
    if(i<2)out.push(`[${tg}] ${l.slice(0,48)} → ${k.slice(-150)} | khu: ${doi}`);ad.closeModal();await sl(3)}
  out.push(`[${tg}] ${ad.tool.seatName(h.seat)}: ${ds.length} hướng (${ds.map(x=>x.k).join(', ')}), bấm ${n}`)}
// 2. liêm thấp có hướng nhận lễ
const T0=G.seatTm(h.seat);h.liem=30;const dsT=kq.trongDS(T0,h).map(x=>x.k);h.liem=70;const dsC=kq.trongDS(T0,h).map(x=>x.k);
out.push('liêm 30: '+dsT.join(',')+' · liêm 70: '+dsC.join(','));if(!dsT.includes('le')||dsC.includes('le'))loi.push('hướng nhận lễ hiện sai theo liêm');
// 3. năm sau làm theo hướng, nhật ký khảo công
const sk=all.find(x=>{const T=G.seatTm(x.k);const W=G.seatWh(x.k);return T&&T.tag==='dan'&&!T.mil&&W&&W.local});ad.tool.seatForce(h,sk.k);h.postT=S().t-30;h.liem=60;
h.flags.qtCach='de';h.flags.qtVS=h.seat;h.flags.qtVT=S().t;const a0=khu();S().queue=[];ad.xfn.qtNam();const a1=khu();ad.closeModal();
const coHop=S().queue.some(q=>q.ev==='qt_viec');out.push('năm sau có hộp: '+(coHop?'CÓ (sai)':'không')+' · thủy lợi '+a0.thuy+'→'+a1.thuy+' · lòng dân '+a0.long+'→'+a1.long);if(coHop)loi.push('năm sau vẫn hiện hộp');
if(a1.thuy<=a0.thuy)loi.push('hướng đê điều không tăng thủy lợi năm sau');
const nk=(S().log||[]).slice(0,30).map(x=>typeof x==='string'?x:(x.m||'')).find(x=>/Khảo công/.test(x));out.push('nhật ký: '+(nk||'không thấy').slice(0,160));if(!nk||!/lo đê điều/.test(nk))loi.push('nhật ký khảo công không ghi hướng');
// 4. việc ghế theo hướng
const dem={hop:0,tong:0};for(let i=0;i<40;i++){h.flags.qtvL=[];S().sched=S().sched.filter(x=>!/^qtv_/.test(x.ev));S().queue=[];h.flags.qtCach='de';h.flags.qtVT=S().t;ad.xfn.qtNam();ad.closeModal();
  const e=S().sched.find(x=>/^qtv_/.test(x.ev));if(e){dem.tong++;if(['qtv_dan','qtv_dan2','qtv_dan6'].includes(e.ev))dem.hop++}}
out.push(`hướng đê điều: ${dem.hop}/${dem.tong} việc ghế thuộc nhóm đê điều (3 trên khoảng 10 việc hợp ghế)`);if(dem.tong&&dem.hop/dem.tong<0.35)loi.push('việc theo hướng không ra nhiều hơn');
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,5).join(' | '):'không'));return out.join('\n')})()
