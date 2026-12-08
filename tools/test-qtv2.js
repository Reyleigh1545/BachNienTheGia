// TEST VIỆC RIÊNG GHẾ ĐỦ 12 MỖI LOẠI (d.1.5.96, Tin 33, 38): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-qtv2.js
// 1. Đếm qtv_* theo loại ghế. 2. Đặt người vào ghế địa phương và ghế ở bộ của từng loại, đếm việc hợp ghế.
// 3. Mở từng việc, bấm từng lựa chọn: hộp có hiện, kết quả có chữ, có dòng "Công khảo năm nay", không lỗi.
// 4. Việc hẹn nhớ ghế: đổi ghế thì việc bị bỏ. 5. Thuế giả không ra cho nhà có quan. 6. Kho, ngân khố Thiên Kinh so với thành khác.
(async()=>{const G=BNTG,ad=G._adm,out=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();const loi=[];
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const txt=()=>{const M=document.querySelector('#modal');return M?(M.textContent||'').replace(/\s+/g,' ').trim():''};
const btns=()=>{const M=document.querySelector('#modal');return M?[...M.querySelectorAll('.choices button:not(:disabled), .choices .btn:not(:disabled)')]:[]};
const h=S().people.find(p=>p.id===S().head);Object.assign(h,{tri:85,eq:75,mi:60,vo:50,suc:90,liem:60,purse:999999});h.born=S().t-38*12;
const EV=ad.EVENTS();const re=/^qtv_(dan|thue|an|hoc|giam|kinh)([0-9]*)$/;const theo={};for(const e of EV){const m=e.id.match(re);if(m)(theo[m[1]]=theo[m[1]]||[]).push(e.id)}
out.push('Số việc mỗi loại: '+Object.entries(theo).map(([k,v])=>k+' '+v.length).join(', '));for(const k in theo)if(theo[k].length!==12)loi.push('loại '+k+' có '+theo[k].length);
const all=ad.tool.seats();let moViec=0,bam=0;
for(const tg of Object.keys(theo)){
  for(const loc of [1,0]){const sk=all.find(x=>{const T=G.seatTm(x.k);const W=G.seatWh(x.k);return T&&T.tag===tg&&!T.mil&&W&&(!!W.local)===!!loc});
    if(!sk){out.push(`[${tg}/${loc?'địa phương':'bộ'}] không có ghế`);continue}ad.tool.seatForce(h,sk.k);
    const hop=theo[tg].filter(id=>{const e=EV.find(x=>x.id===id);try{return !e.c||e.c(h,{})}catch(er){loi.push(id+' c lỗi '+er.message);return false}});
    out.push(`[${tg}/${loc?'địa phương':'bộ'}] ${ad.tool.seatName(h.seat)}: hợp ${hop.length} việc`);if(loc&&hop.length<6)loi.push(tg+' ghế địa phương chỉ '+hop.length);
    if(!loc&&tg!=='dan')continue; /* bấm từng việc một lần ở ghế địa phương (dan cả ghế bộ nếu có) */
    for(const id of hop){for(let i=0;i<4;i++){S().queue=[];h.flags.qtB=0;G.enqueue('ev',h.id,{ev:id,data:{}});ad.nextPopup();await sl(10);const t=txt();if(!t){loi.push(id+' không hiện hộp');break}
      if(i===0){moViec++;if(/undefined|NaN|\[object/.test(t))loi.push(id+' lời lỗi: '+t.slice(0,120))}
      const b=btns();if(!b[i])break;const l=b[i].textContent.trim();b[i].click();await sl(10);const k=txt();bam++;
      if(!/Công khảo năm nay/.test(k))loi.push(id+' lựa '+(i+1)+' thiếu dòng công khảo');if(/undefined|NaN|\[object/.test(k))loi.push(id+' kết quả lỗi: '+k.slice(-150));
      if(i===0&&id.endsWith('7'))out.push('   mẫu '+id+': '+t.slice(0,200)+' || '+l.slice(0,50)+' → '+k.slice(-160));ad.closeModal();await sl(3)}}}}
out.push(`Đã mở ${moViec} việc, bấm ${bam} lựa chọn.`);
// 4. việc hẹn nhớ ghế
const sk1=all.find(x=>{const T=G.seatTm(x.k);const W=G.seatWh(x.k);return T&&T.tag==='dan'&&!T.mil&&W&&W.local});const sk2=all.find(x=>{const T=G.seatTm(x.k);return T&&T.tag==='hoc'&&!T.mil});
ad.tool.seatForce(h,sk1.k);h.postT=S().t-30;let hen=[];for(let i=0;i<30&&!hen.length;i++){S().sched=S().sched.filter(x=>!/^qtv_/.test(x.ev));S().queue=[];try{ad.xfn.qtNam()}catch(er){loi.push('qtNam lỗi '+er.message);break}ad.closeModal();hen=S().sched.filter(x=>/^qtv_/.test(x.ev))}
out.push('việc hẹn sau kỳ khảo công: '+(hen.map(x=>x.ev+' seatChk '+(x.data&&x.data.seatChk===h.seat?'đúng ghế':'SAI')).join(', ')||'không có'));if(!hen.length)loi.push('không hẹn được việc ghế');
const evHen=hen[0]&&hen[0].ev;ad.tool.seatForce(h,sk2.k);hen.forEach(x=>x.t=S().t+1);S().queue=[];ad.closeModal();try{ad.advance()}catch(er){out.push('advance lỗi '+er.message)}await sl(30);
const conRa=S().queue.some(q=>q.ev===evHen)||(evHen&&txt().includes('Công khảo'));out.push('đổi ghế rồi việc hẹn cũ còn ra: '+(conRa?'CÓ (sai)':'không'));if(conRa)loi.push('việc hẹn ghế cũ vẫn ra');ad.closeModal();S().queue=[];
// 5. lặp hộp Việc của chức: lần đầu có hộp, năm sau ghi nhật ký
h.flags.qtVS=null;h.flags.qtCach=null;S().queue=[];h.postT=S().t-30;ad.xfn.qtNam();const q1=S().queue.filter(q=>q.ev==='qt_viec').length;S().queue=[];ad.closeModal();h.flags.qtCach=1;ad.xfn.qtNam();const q2=S().queue.filter(q=>q.ev==='qt_viec').length;S().queue=[];ad.closeModal();
out.push('hộp Việc của chức: ghế mới '+q1+' hộp, năm sau '+q2+' hộp');if(q1!==1||q2!==0)loi.push('hộp Việc của chức lặp sai');
// 6. Thiên Kinh so với thành khác
try{G.kt.ensure();const list=[];for(const st of window.D.WORLD.st){if(st.t<2)continue;const o=window.BN_WSO.noi(st.id);if(o&&o.nganKho!=null)list.push([st.n,st.t,o.kho,o.nganKho])}
  list.sort((a,b)=>b[3]-a[3]);out.push('Thành theo ngân khố (tên, hạng, kho, ngân khố):');list.slice(0,6).forEach(r=>out.push('   '+r.join(' · ')));
  const kinh=list.find(r=>r[1]===3&&/Thiên Kinh/.test(r[0]));if(kinh){const hk=list.filter(r=>r[2]>kinh[2]).length,hn=list.filter(r=>r[3]>kinh[3]).length;out.push(`Thiên Kinh: kho đứng sau ${hk} thành, ngân khố sau ${hn} thành`);if(hk||hn)loi.push('Thiên Kinh chưa giàu nhất')}}catch(er){out.push('đo thành lỗi '+er.message)}
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,5).join(' | '):'không'));return out.join('\n')})()
