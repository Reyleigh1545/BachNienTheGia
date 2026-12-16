// d.1.5.141 (Tin 86): thành thân thì dứt mọi mối tình dở dang; người cưới về không còn là người quen có đời riêng. node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-tin86.js
(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms));const out=[];const S=()=>G.S();ad.closeModal();await sl(80);let hong=0;
const kq=(t,ok,g)=>{if(!ok)hong++;out.push((ok?'ĐẠT  ':'HỎNG ')+t+(g?' :: '+String(g).slice(0,240):''))};const MAP=typeof ad.EVMAP==='function'?ad.EVMAP():ad.EVMAP;const E=id=>MAP[id];
const YEU=['td_b','td_c','td_d','td_e','c7_b','c7_c','tt_c','tt_d','tinh_hoi_xuan_b','tinh_tieu_thu_b','tinh_tieu_thu_c','rd_don_phuong','rd_thien_cam','rd_nay_sinh','rd_lua_chon','rd_ra_mat','rd_tieng_don','rd_xa_cach'];
kq('đủ mọi bước yêu đương trong kho',YEU.every(id=>E(id)&&E(id)._yb),YEU.filter(id=>!E(id)||!E(id)._yb).join());
const h=G.head();h.g='nam';h.born=S().t-22*12;h.spouse=null;Object.assign(h,{tri:80,mi:80,eq:80,vo:70});S().money=5e6;S().queue.length=0;S().sched=[];
/* đúng cảnh trong save: làm quen người thứ nhất rồi cưới người thứ hai */
const d1={};E('td_gap').x(h,d1);const L1=E('td_gap').o(h,d1);(L1[0].y)(h,d1);const n1=G.tie.get(d1.npc);
kq('làm quen xong có bước hẹn',S().sched.some(x=>x.ev==='td_b'));
kq('đang theo đuổi thì không gặp thêm ý trung nhân',!E('y_trung_nhan').c(h,{})&&!E('td_gap').c(h,{}));
const d2={};E('y_trung_nhan').x(h,d2);const n2=G.tie.get(d2.npc);E('y_trung_nhan').o(h,d2)[0].y(h,d2);const vo=G.spouseOf(h);
kq('cưới được người thứ hai',!!vo&&G.nameOf(vo)===n2.n,vo&&G.nameOf(vo));
kq('mọi bước yêu đương đã dứt',!S().sched.some(x=>YEU.includes(x.ev))&&!S().queue.some(x=>YEU.includes(x.ev)));
kq('người thứ nhất thôi là người thương',!n1.vai.includes('nguoi_thuong'),n1.vaiTxt+' · '+n1.nghe);
kq('vợ không còn là người quen riêng',!n2.vai.length);
kq('nhật ký nói rõ',S().log.slice(0,6).concat(S().log.slice(-6)).some(l=>/từ đó khép lại/.test(l.m)),(S().log.find(l=>/từ đó khép lại/.test(l.m))||{}).m);
const con=YEU.filter(id=>{try{return E(id).c(h,{npc:n1.id,sp:d1.sp,sc:3,who:h.id})}catch(e){return true}});kq('có vợ thì không bước nào ra được',!con.length,con.join());
h.tinh={pt:{sur:'Lưu',given:'Nguyệt'},st:2};const mo=['y_trung_nhan','td_gap','rd_gap','tinh_hoi_xuan','tinh_thu_tinh','tinh_thanh_mai','tinh_tieu_thu','tinh_dich','tt_a','lnh_a','c7_thu'].filter(id=>{for(let i=0;i<20;i++)try{if(E(id).c(h,{}))return true}catch(e){}return false});kq('có vợ thì không mở mối tình mới',!mo.length,mo.join());h.tinh=null;
/* người độc thân vẫn yêu được */
const em=G.mkPerson({g:'nam',surname:S().surname,born:S().t-21*12,parents:[h.id],hh:h.hh});em.born=S().t-21*12;em.hh=h.hh;em.parents=[h.id];if(!S().people.includes(em))S().people.push(em);G.ensurePersona(em);Object.assign(em,{tri:80,mi:80});
kq('người độc thân vẫn theo được chuỗi',E('td_b').c(em,{npc:n1.id})!==false&&E('y_trung_nhan').c(em,{}));
const d3={};E('td_gap').x(em,d3);kq('người sau có người thương của riêng mình',d3.npc!==d1.npc&&G.tie.get(d3.npc).n===d3.sp.surname+' '+d3.sp.given);
/* save cũ: người có vợ mà còn mối dở */
const st=structuredClone(S());const hh=st.people.find(p=>p.id===h.id);hh.tinh={pt:{sur:'Lưu',given:'Nguyệt'},st:2};st.sched.push({t:st.t+3,cid:h.id,ev:'td_c',data:{npc:n1.id}});st.np.l[n1.id].vai=['nguoi_thuong'];st.np.l[n2.id].vai=['nguoi_thuong'];
const m=ad.migrate(st);kq('nạp save cũ thì tự dọn',!m.people.find(p=>p.id===h.id).tinh&&!m.sched.some(x=>x.ev==='td_c')&&!m.np.l[n2.id].vai.length&&m.np.l[n1.id].vai[0]==='quen');
return 'HỎNG '+hong+'\n'+out.join('\n')})()
