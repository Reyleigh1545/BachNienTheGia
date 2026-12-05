// TEST GIANG HỒ PHẦN 2 (d.1.5.87): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-giangho2.js
// A. Người vào phái: nhiệm vụ phái (đọc lời, bấm, so kho phái, túi, công phái, ổ cướp), Tàng kinh các.
// B. Khai tông lập phái: nút ở hồ sơ, hộp chọn, phái mới trong sổ, trang Môn phái của mình (xây, mộ, truyền võ, phân đà, rút góp bạc), chạy 15 năm xem kinh tế phái.
// C. Minh chủ mở đường Khởi nghĩa; T10 chặng.  D. Nhân duyên ba bước và cưới.  E. Ba chuyện chỗ ở.
(async()=>{const G=BNTG,ad=G._adm,out=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();const H=G.gh;const loi=[];
const txt=()=>{const M=document.querySelector('#modal');if(!M)return '';const c=M.cloneNode(true);c.querySelectorAll('.evband,.pbanner,.kinstrip').forEach(x=>x.remove());return (c.textContent||'').replace(/\s+/g,' ').trim()};
const btns=()=>{const M=document.querySelector('#modal');return M?[...M.querySelectorAll('.choices button:not(:disabled), .choices .btn:not(:disabled), button[data-ok]')]:[]};
const bam=async re=>{const b=btns();const k=re?b.find(x=>re.test(x.textContent)):b[0];if(!k){loi.push('không thấy nút '+re);return null}const t=k.textContent.trim().slice(0,60);k.click();await sl(10);return t};
async function goi(id,data,re){S().queue=[];G.enqueue('ev',h.id,{ev:id,data:data||{}});ad.nextPopup();await sl(15);const t1=txt();const nut=await bam(re);const t2=txt();out.push(`  [${id}] ${t1.slice(0,380)}\n    → bấm "${nut}" → ${t2.slice(-260)}`);let g=0;while(ad.modalOpen()&&g++<4){const b=btns();if(b[0])b[0].click();else ad.closeModal();await sl(5)}}
const h=S().people.find(p=>p.id===S().head);G.kt.ensure();window.BN_TL.ensure();
const sc=S().wr.sects.find(x=>x.al==='chinh');h.job='hiep';h.lv=0;h.away={type:'jh',p:sc.p};h.flags.ghs=sc.id;h.flags.gh=2;h.vo=125;h.fame=300;h.purse=50000;h.suc=90;
out.push(`A. ${h.given} vào ${sc.n} ở ${D=window.D,D.PROV[sc.p].n}, kho phái ${Math.round(sc.kho/1000)} bạc`);
for(let i=0;i<3;i++){const n=H.nvTao(h);if(!n){loi.push('nvTao rỗng');break}const k0=sc.kho,p0=h.purse,c0=H.cp(h);const f=n.f&&window.BN_TL.lay(n.f);const fp=f?f.pow:null;
  await goi('gh_nv',n,/Nhận việc/);out.push(`    loại ${n.k}: kho phái ${Math.round(k0/1000)}→${Math.round(sc.kho/1000)} túi ${p0}→${h.purse} công phái ${c0}→${H.cp(h)}${f?` ổ ${f.n} ${fp}→${f.pow}`:''}`)}
h.flags.ghCP=100;h.flags.tkcT=-999;H.tkcPopup(h);await sl(10);out.push('  Tàng kinh các: '+txt().slice(0,400));const v0=h.vo;await bam(/nhập môn/i);out.push(`    học → võ ${v0}→${h.vo}, công phái ${H.cp(h)} | ${txt().slice(-150)}`);ad.closeModal();
// B
h.vo=160;h.fame=1200;h.purse=1200000;h.flags.gh=2;h.flags.ghc=null;ad.openSheet(h.id);await sl(30);const nutLP=[...document.querySelectorAll('[data-do="lapphai"]')].length;out.push(`B. nút Khai tông lập phái ở hồ sơ: ${nutLP}`);
{const b=document.querySelector('[data-do="lapphai"]');if(b){b.click();await sl(20)}else{ad.closeModal();H.lapPopup(h);await sl(20)}}
out.push('  hộp lập phái: '+txt().slice(0,500));await bam(/Khai sơn/);
const pm=H.phaiMinh(h);if(!pm){loi.push('không lập được phái')}else{const f=H.fzOf(pm);out.push(`  phái mới: ${pm.n} ở ${D.PROV[pm.p].n} ${pm.al} ds ${pm.ds} sức ${pm.pow} · sổ thế lực: ${f?f.n+' chưởng môn '+f.chu.n+' pc='+!!f.chu.pc:'KHÔNG'} · túi còn ${h.purse} · danh xưng ${H.ten(h)} · cao=${H.cao(h)}`);
  out.push('  hàng đợi: '+S().queue.map(e=>e.ev).join(','));await goi('lp_khai_son',{},/đại lễ/);
  h.purse=9000000;H.phaiPopup(h);await sl(10);out.push('  trang phái: '+txt().slice(0,600));
  for(const re of [/Xây sơn môn/,/Chiêu mộ/,/truyền võ/,/Góp 100/]){H.phaiPopup(h);await sl(5);const t=await bam(re);out.push(`    ${t} → sơn ${pm.son} dsMax ${pm.dsMax} ds ${pm.ds} sức ${pm.pow} kho ${Math.round(pm.kho/1000)}`)}ad.closeModal();
  const lg=[];for(let y=0;y<15;y++){for(let m=0;m<12;m++){h.suc=90;h.ill=null;try{ad.advance()}catch(e){loi.push('advance '+e.message)}let g=0;while(S()&&(S().queue.length||ad.modalOpen())&&g++<30){if(!ad.modalOpen()){try{ad.nextPopup()}catch(e){S().queue.shift();continue}}if(!ad.modalOpen())continue;const t=txt();const id=(t.match(/Nhiệm vụ của phái|Phái lâu đời|Người tài xin|Người cùng đường|Cùng du sơn|Kết tóc|Đêm ở nhà trọ|Ngủ nhờ|Đêm ngoài trời/)||[])[0];if(id)lg.push(id);const b=btns();const k=b[Math.floor(Math.random()*b.length)];if(k)k.click();else ad.closeModal();await sl(1)}}
    if(y%5===4)out.push(`  năm +${y+1}: ${pm.n} ds ${pm.ds} sức ${pm.pow} kho ${Math.round(pm.kho/1000)} thu ${pm.thu} chi ${pm.chi} · chủ ${H.ten(h)} túi ${Math.round(h.purse/1000)} bạc · nơi ${D.PROV[h.away.p].n}`)}
  out.push('  sự kiện gặp: '+JSON.stringify(lg.reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{})))}
// C
H.lam(h,'thử');out.push(`C. minh chủ: ${H.isLord(h)} · đường Khởi nghĩa mở: ${G._adm&&G.S().usWait?'chờ':''} usStatus=${(window.ENGX_FN||{}).x||''}`);
{const W=(G._adm.wp||{});const wp=W.list?(typeof W.list==='function'?W.list():W.list):null;const t10=wp&&wp.find(x=>x.id==='T10');out.push('  T10 chặng: '+(t10?t10.st():'?'))}
// D
h.spouse=null;h.flags.ghDuyen=null;await goi('ghd_gap',{},/Hẹn cùng/);await goi('ghd_dong_hanh',{},/Ngỏ lời/);if(h.flags.ghDuyen){await goi('ghd_thanh_than',{},/trời đất/);const sp=h.spouse&&S().people.find(p=>p.id===h.spouse);out.push(`D. cưới: ${sp?sp.given+' nghề '+sp.job+' ở '+(sp.away?D.PROV[sp.away.p].n:'nhà'):'không cưới (ngỏ lời hụt)'}`)}else out.push('D. ngỏ lời hụt');
// E
h.flags.lapPhai=null;h.flags.ghs=null;h.flags.gh=0;h.flags.ghc=null;S().gh.mc=null;S().gh.lord=null;for(const [pu,id] of [[5000,'ghc_tro'],[200,'ghc_nho'],[0,'ghc_co']]){h.purse=pu;out.push(`E. chỗ ở ${H.cho(h)} (cần ${id})`);await goi(id,{},null)}
out.push('lỗi: '+(loi.join('; ')||'không'));return out.join('\n')})()
