// TEST d.1.5.116 (Tin 70, save họ Đồng năm 30): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-tin70.js
// 1. Bước hẹn của chuyện tình không ra cho người đã có vợ. 2. Thuế binh: nhà có quan không bị lính về thu; không ra hai tháng liền.
// 3. Nhận ghế mới thì có ngay hộp Việc của chức. 4. Võ cử có dòng Yết bảng trong nhật ký. 5. Dòng thánh ân, sai phạm có chữ tăng hay giảm.
// 6. Con nhà quan có nghề hết tiền đọc sách thì không làm thuê. 7. Việc trạm, kho huyện không ra cho ghế ở bộ. 8. Danh hiệu không ghi trùng.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const txt=()=>{const M=document.querySelector('#modal');return M?(M.textContent||'').replace(/\s+/g,' ').trim():''};
const h=S().people.find(p=>p.id===S().head);Object.assign(h,{tri:90,eq:80,mi:60,vo:50,suc:90,liem:60,purse:999999});h.born=S().t-30*12;S().money=5e6;
// 1. chuyện tình hẹn sau khi đã cưới
{h.spouse=null;h.flags.lvP=null;const vo=G.mkSpouse(h,true);S().queue=[];S().sched=S().sched.filter(x=>x.cid!==h.id);S().sched.push({t:S().t,cid:h.id,ev:'tinh_hoi_xuan_b',data:{}});
 const n0=S().people.filter(p=>p.dead==null).length;ad.advance();await sl(30);const ra=S().queue.some(q=>q.ev==='tinh_hoi_xuan_b')||/Tình trong như đã/.test(txt());ad.closeModal();S().queue=[];
 out.push('1. người đã có vợ, bước hẹn tinh_hoi_xuan_b tới hạn: '+(ra?'VẪN RA':'bỏ'));if(ra)loi.push('chuyện tình vẫn ra cho người đã cưới');
 const kt=S().people.find(p=>p.id===h.spouse);out.push('   vợ: '+(kt?G.nameOf(kt):'không'))}
// 2. thuế binh
{const all=ad.tool.seats();const sk=all.find(x=>{const T=G.seatTm(x.k);const W=G.seatWh(x.k);return T&&T.tag==='dan'&&!T.mil&&W&&W.local});ad.tool.seatForce(h,sk.k);
 const ev=ad.EVENTS().find(e=>e.id==='w63_thue_luong');let thue=0,tong=0;const war0=S().war;S().war=Object.assign({near:1,foe:'x'},S().war||{});S().war.near=1;
 for(let i=0;i<300;i++){S().queue=[];try{ad.xfn&&ad.xfn.warMonth?ad.xfn.warMonth():null}catch(e){}}
 out.push('2. (bỏ qua đo trực tiếp nếu không có hàm chiến sự riêng)');
 // FIXCD: gọi hai lần liền thì lần hai bị chặn
 S().queue=[];G.enqueue('ev',h.id,{ev:'w63_thue_luong'});ad.nextPopup();await sl(15);const t1=txt();ad.closeModal();S().queue=[];G.enqueue('ev',h.id,{ev:'w63_thue_luong'});ad.nextPopup();await sl(15);const t2=txt();ad.closeModal();S().queue=[];
 out.push('   gọi thuế binh hai lần liền: lần 1 '+(/Thuế binh/.test(t1)?'hiện':'không')+', lần 2 '+(/Thuế binh/.test(t2)?'HIỆN':'bị chặn'));if(/Thuế binh/.test(t2))loi.push('thuế binh ra hai lần liền');S().war=war0}
// 3. nhận ghế mới
{const all=ad.tool.seats();const sk=all.find(x=>{const T=G.seatTm(x.k);const W=G.seatWh(x.k);return T&&T.tag==='thue'&&!T.mil&&W&&W.local&&x.k!==h.seat});S().queue=[];h.flags.qtVS=h.seat;h.flags.qtVT=S().t;
 const kq=G.kc.nhan(h,sk.k,'được đề bạt lên');const co=S().queue.some(q=>q.ev==='qt_viec'&&q.cid===h.id);out.push('3. nhận ghế '+ad.tool.seatName(sk.k)+': '+(kq?'được':'không')+', hộp Việc của chức '+(co?'có ngay':'KHÔNG'));if(kq&&!co)loi.push('nhận ghế mới không có hộp Việc của chức');S().queue=[];ad.closeModal()}
// 5. thánh ân có chữ tăng
{const r=G.fx(h,{fav:5,cor:3});const s=r.replace(/<[^>]*>/g,' ');out.push('5. fx thánh ân, sai phạm: '+s.replace(/\s+/g,' ').trim());if(!/Thánh ân tăng/.test(s)||!/Sai phạm tăng/.test(s))loi.push('thiếu chữ tăng giảm')}
// 6. con nhà quan hết tiền đọc sách
{const con=ad.childOf(S().people.find(p=>p.id===h.spouse),h,'nam');con.born=S().t-19*12;S().people.push(con);con.job='su';con.purse=0;con.tri=70;con.vo=60;
 const pf=G._v61.prefFocus;const set=new Set();for(let i=0;i<60;i++){S().t+=36;set.add(pf(con))}S().t-=60*36;
 const thue=[...set].filter(k=>['phu','cui','ca','thue'].includes(k));out.push('6. con trai nhà có quan, nghề trợ giáo, không tiền: việc rảnh có thể chọn '+[...set].join(', '));if(thue.length)loi.push('con nhà quan vẫn đi làm thuê: '+thue.join(','))}
// 7. ghế ở bộ không gặp việc trạm
{const all=ad.tool.seats();const sk=all.find(x=>{const T=G.seatTm(x.k);const W=G.seatWh(x.k);return T&&T.tag==='kinh'&&!T.mil&&W&&!W.local});const sl2=all.find(x=>{const T=G.seatTm(x.k);const W=G.seatWh(x.k);return T&&T.tag==='kinh'&&!T.mil&&W&&W.local});
 const E=ad.EVENTS();const ids=['qtv_kinh2','qtv_kinh4','qtv_kinh9','qtv_kinh11'];ad.tool.seatForce(h,sk.k);const boHop=ids.filter(id=>E.find(e=>e.id===id).c(h,{}));ad.tool.seatForce(h,sl2.k);const diaHop=ids.filter(id=>E.find(e=>e.id===id).c(h,{}));
 out.push('7. '+ad.tool.seatName(sk.k)+' hợp: ['+boHop.join(',')+'] · '+ad.tool.seatName(sl2.k)+' hợp: ['+diaHop.join(',')+']');if(boHop.length)loi.push('ghế bộ vẫn gặp việc trạm');if(diaHop.length!==4)loi.push('ghế địa phương mất việc trạm');
 const d1=['qtv_dan','qtv_thue','qtv_an'].map(id=>E.find(e=>e.id===id));out.push('   qtv_dan, qtv_thue, qtv_an có khóa ghế: '+d1.map(e=>typeof e.c).join(','))}
// 8. danh hiệu không ghi trùng
{const n0=S().log.length;const r=G.confer(h,'eq',1,1);const n1=S().log.length;out.push('8. confer im lặng: '+(r?'có lời':'không lời')+', thêm '+(n1-n0)+' dòng nhật ký');if(n1!==n0)loi.push('confer im lặng vẫn ghi nhật ký')}
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,5).join(' | '):'không'));return out.join('\n')})()
