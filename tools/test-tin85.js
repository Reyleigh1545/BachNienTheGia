// d.1.5.141 (Tin 82, Tin 85): thử các hộp vừa sửa theo bản đánh giá của người chơi. node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-tin85.js
(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms));const out=[];const S=()=>G.S();ad.closeModal();await sl(80);
let hong=0;const kq=(ten,ok,ghi)=>{if(!ok)hong++;out.push((ok?'ĐẠT  ':'HỎNG ')+ten+(ghi?' :: '+String(ghi).slice(0,260):''))};
const M=()=>document.getElementById('modal').textContent.replace(/\s+/g,' ').trim();
const dong=async()=>{S().queue.length=0;ad.closeModal();await sl(60)};
const h=G.head();S().money=5e6;h.purse=5e4;h.born=S().t-30*12;
/* hộp chọn trường: tuổi thật, Trường phủ ở kinh */
const vo=G.spouseOf(h);const con=ad.childOf?null:null;
const mk=(tuoi,g)=>{const p=G.mkPerson({g:g||'nữ',surname:S().surname,born:S().t-tuoi*12,parents:[h.id],hh:h.hh});p.given=p.given||'Lan';if(p.born==null||G.age(p)!==tuoi)p.born=S().t-tuoi*12;p.parents=[h.id];p.hh=h.hh;if(!S().people.includes(p))S().people.push(p);G.ensurePersona(p);return p};
const be=mk(7);G.enqueue('school',be.id,{lvl:1});ad.nextPopup();await sl(150);{const t=M();kq('hộp chọn trường ghi đúng tuổi',/7 tuổi · Vỡ lòng/i.test(t),(t.match(/\d+ tuổi · Vỡ lòng/i)||[t.slice(0,160)])[0])}await dong();
const loc0=Object.assign({},S().loc);S().loc.p='thien_kinh';S().loc.t=2;const lon=mk(11,'nam');G.enqueue('school',lon.id,{lvl:2});ad.nextPopup();await sl(150);{const t=M();kq('ở kinh là Trường phủ',/Trường phủ/.test(t)&&!/Trường huyện/.test(t),t.slice(0,200))}await dong();
/* việc rảnh của nhà giàu */
Object.assign(S().loc,loc0);
/* quan hệ của gia chủ có cả con nhỏ */
const nho=mk(2);ad.openSheet(h.id);await sl(200);{const el=document.createElement('div');el.innerHTML=ad.sheetHTML(h);kq('con 2 tuổi có trong phần Quan hệ',[...el.querySelectorAll('.relrow')].some(b=>b.dataset.sel===nho.id))}ad.closeModal();await sl(60);
/* gia quy */
S().rules.length=0;ad.addRule('tietkiem');{const D0=G.D.RULES||{};const L=Object.keys(D0).map(k=>[k,ad.ruleWhy(k),ad.ruleReq(k)]).filter(x=>x[2]&&!S().rules.includes(x[0]));kq('đang đợi vẫn hiện điều kiện còn thiếu',!L.length||L.every(x=>/Cần:/.test(x[1])),L.slice(0,2).map(x=>x[1]).join(' | '))}
/* đỡ đẻ */
if(!G.spouseOf(h)){const sp=G.mkSpouse(h,{});if(sp&&!S().people.includes(sp))S().people.push(sp);if(sp){h.spouse=sp.id;sp.spouse=h.id;sp.hh=h.hh}}
const me=h.g==='nữ'?h:G.spouseOf(h);if(me){me.born=S().t-25*12;me.suc=80;me.preg={t:S().t-9,care:0,due:S().t,f:h.g==='nữ'?(G.spouseOf(h)||h).id:h.id,twins:false};await dong();G.enqueue('birth',me.id);ad.nextPopup();await sl(150);{const t=M();const L=t.match(/mẹ mất sức [a-zà-ỹ ]{2,9}/gi)||[];kq('các lựa chọn đỡ đẻ nói khác nhau ở đâu',new Set(L).size>=2,L.join(' | ')||t.slice(0,300))}await dong()}else out.push('BỎ  không có người mẹ');
/* ví tiền: con trưởng thành tiêu, tiền riêng trước, công quỹ sau */
const tl=mk(20,'nam');tl.purse=100;{const a=S().money,r=G.fx(tl,{money:-300}).replace(/<[^>]*>/g,' ');kq('chi tiền ghi đúng từng túi',/Công quỹ[^\d]*200/.test(r)&&/Tiền riêng[^\d]*100/.test(r)&&Math.round(a-S().money)===200,r)}
/* thông gia */
{const cl=ad.w_clans(S().loc.p)[0];if(cl){const d={cl:cl.id,p:S().loc.p};h.bf={sur:cl.sur,cid:cl.id};G.enqueue('ev',h.id,{ev:'w63_ho_qua',data:Object.assign({_force:1},d)});ad.nextPopup();await sl(150);const t=M();kq('họ bên vợ được gọi là thông gia',/thông gia/.test(t),t.slice(0,300));delete h.bf;await dong()}}
/* kết Loạn thế */
G.alive().forEach(p=>{p.dead=S().t;p.flags=p.flags||{}});h.flags.chetBinh=1;G.gameOver();await sl(150);{const t=M();kq('kết Loạn thế',/Loạn thế/.test(t)&&S()._mes&&!!S()._mes.L5,t.slice(0,200))}
return 'HỎNG '+hong+'\n'+out.join('\n')})()
