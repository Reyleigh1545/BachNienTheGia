// TEST SỰ KIỆN NHÀ TRONG THẾ GIỚI (d.1.5.86): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-tgev.js
// Ép tình hình khu nhà (đói, dịch, thủy lợi hỏng, dân loạn), gọi vòng năm, đọc hộp, bấm từng lựa chọn, so số khu trước và sau. Cuối: chạy 40 năm đếm số lần mỗi sự kiện ra.
(async()=>{const G=BNTG,ad=G._adm,out=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(50);const S=()=>G.S();
const txt=()=>{const M=document.querySelector('#modal');return M?M.innerText.replace(/\s+/g,' ').slice(0,420):''};
const btns=()=>{const M=document.querySelector('#modal');return M?[...M.querySelectorAll('.choices button:not(:disabled), .choices .btn:not(:disabled)')]:[]};
G.kt.ensure();S().money=Math.max(S().money,200000);const p=S().loc.p;const x=()=>S().kt.k[p];const loi=[];
async function thu(ten,dung,id,chon){dung();S().tgcd={};S().queue=[];window.BN_TGEV(S().kt,S().kt.tin||[]);const q=S().queue.map(e=>e.ev);
  out.push(`\n== ${ten}: hàng đợi [${q.join(',')}]`);if(!q.includes(id)){loi.push(ten+': không xếp '+id);return}
  ad.nextPopup();await sl(20);out.push('  '+txt());const b=btns();out.push('  lựa chọn: '+b.map(z=>z.textContent.trim()).join(' | '));
  const tr={kho:x().kho,thuy:x().thuy,long:x().long,dich:x().dich,money:S().money};const k=b[Math.min(chon,b.length-1)];if(k)k.click();await sl(20);
  out.push('  bấm "'+(k?k.textContent.trim():'-')+'" → '+txt().slice(0,300));out.push(`  khu: kho ${tr.kho}→${x().kho} thủy ${tr.thuy}→${x().thuy} lòng ${tr.long}→${x().long} dịch ${tr.dich}→${x().dich} tiền ${tr.money}→${S().money}`);
  let g=0;while(ad.modalOpen()&&g++<5){const b2=btns();if(b2[0])b2[0].click();else ad.closeModal();await sl(10)}}
const thuong=()=>{x().doi=0;x().dich=0;x().thuy=80;S().kt.tin=[]};
await thu('đói, nhà khá',()=>{thuong();x().doi=0.2;x().mua=0.7;S().money=200000},G.tierIdx()>=2?'tg_doi_kem':'tg_doi_ngheo',0);
await thu('dịch',()=>{thuong();x().dich=5},'tg_dich_khu',1);
await thu('đê hỏng',()=>{thuong();x().thuy=40;if(S().loc.t===2)S().loc.t=1},'tg_dap_de',0);
const T=window.BN_TL;const f=T.lap?T.lap('thophi','Đám dân đói Thử',p,40):null;if(f)S().fz.l.push(f);
await thu('dân loạn',()=>{thuong();if(f)S().kt.tin=[{p,loan:f.id,m:'x'}]},'tg_dan_loan',2);
if(f)out.push('  sức giặc sau: '+(T.lay(f.id)||{}).pow);
// chạy 40 năm đếm
const dem={};const h=S().people.find(q=>q.id===S().head);
for(let m=0;m<480;m++){if(!S()||S().over){loi.push("hết ván tháng "+m);break}h.suc=Math.max(h.suc,80);h.ill=null;if(m%12===0)h.born=S().t-35*12;try{ad.advance()}catch(e){loi.push('advance '+e.message);break}
  let g=0;while(S()&&(S().queue.length||ad.modalOpen())&&g++<40){if(!ad.modalOpen()){try{ad.nextPopup()}catch(e){S().queue.shift();continue}}if(!ad.modalOpen())continue;const t=document.querySelector('#modal h3,#modal .evt');const tt=txt();const id=(tt.match(/Đói kém trong vùng|Năm đói|Đê điều hư hỏng|Dịch trong vùng|Dân đói nổi loạn/)||[])[0];if(id)dem[id]=(dem[id]||0)+1;const b=btns();const k=b[Math.floor(Math.random()*b.length)];if(k)k.click();else ad.closeModal();await sl(1)}}
out.push('\n40 năm: '+JSON.stringify(dem));out.push('lỗi: '+(loi.join('; ')||'không'));return out.join('\n')})()
