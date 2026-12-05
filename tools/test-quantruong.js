// TEST QUAN TRƯỜNG (d.1.5.88): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-quantruong.js
// A. Gia chủ làm Chủ bộ ở huyện nhà: cấp trên trực tiếp, hồ sơ không còn nút Thăng tiến, hộp Việc của chức (đọc lời, bấm).
// B. Chạy 30 năm, bấm hộp như người chơi chăm việc: ghi ghế từng năm, điểm khảo công, ai đề bạt.  C. Ép điều đi xa (bị làm khó).
// D. Võ cử: người võ cao, binh thư thấp vẫn đỗ, cấp nhận theo binh thư.  E. Quan võ: Binh bộ bổ ghế, thượng quan xét lên cấp.
(async()=>{const G=BNTG,ad=G._adm,out=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();const Q=G.kc;const loi=[];
const txt=()=>{const M=document.querySelector('#modal');if(!M)return '';const c=M.cloneNode(true);c.querySelectorAll('.evband,.pbanner,.kinstrip').forEach(x=>x.remove());return (c.textContent||'').replace(/\s+/g,' ').trim()};
const btns=()=>{const M=document.querySelector('#modal');return M?[...M.querySelectorAll('.choices button:not(:disabled), .choices .btn:not(:disabled), button[data-ok]')]:[]};
const bam=async re=>{const b=btns();const k=re?b.find(x=>re.test(x.textContent)):b[0];if(!k){loi.push('không thấy nút '+re);return null}const t=k.textContent.trim().slice(0,70);k.click();await sl(10);return t};
async function xong(){let g=0;while(ad.modalOpen()&&g++<5){const b=btns();if(b[0])b[0].click();else ad.closeModal();await sl(5)}}
const h=S().people.find(p=>p.id===S().head);Object.assign(h,{tri:92,eq:82,mi:62,suc:95,liem:62});h.born=S().t-30*12;
const p0=S().loc.p;const sk=ad.tool.seats().find(x=>x.k.indexOf('chubo|H:'+p0+':')===0);if(!sk){loi.push('không có ghế Chủ bộ ở '+p0)}
out.push('A. '+ad.tool.seatForce(h,sk.k)+` ${h.given} làm ${ad.tool.seatName(h.seat)} (bậc ${h.lv*2+h.sg})`);h.m=55;
const sup=Q.capTren(h);out.push(`  cấp trên trực tiếp: ${sup?ad.tool.seatName(sup.key)+' · '+sup.n+(sup.np?' (NPC thật, thẻ được)':sup.fam?' (người nhà)':''):'KHÔNG CÓ'}`);
ad.openSheet(h.id);await sl(30);out.push(`  nút Thăng tiến ở hồ sơ: ${document.querySelectorAll('[data-do="office"]').length} · nút Từ quan: ${document.querySelectorAll('[data-do="resign"]').length}`);ad.closeModal();
S().queue=[];G.enqueue('ev',h.id,{ev:'qt_viec',data:{sup:sup&&sup.np?sup.np.id:null}});ad.nextPopup();await sl(15);out.push('  [qt_viec] '+txt().slice(0,600));const nut=await bam(/^1/);out.push(`    → bấm "${nut}" → ${txt().slice(-160)}`);await xong();
// B
const lich=[];const dem={};let lastSeat=h.seat,lastJob=h.job;
for(let y=0;y<30;y++){for(let m=0;m<12;m++){if(!S()||S().over){loi.push('hết ván');break}h.suc=Math.max(h.suc,85);h.ill=null;h.tam=Math.max(h.tam,60);try{ad.advance()}catch(e){loi.push('advance '+e.message)}
    let g=0;while(S()&&(S().queue.length||ad.modalOpen())&&g++<30){if(!ad.modalOpen()){try{ad.nextPopup()}catch(e){S().queue.shift();continue}}if(!ad.modalOpen())continue;const t=txt();
      const k=(t.match(/Việc của chức|Đề bạt|Điều đi nơi khác|Đường thăng tiến|Hoạn lộ|Hai làng tranh nước|Sổ thuế lệch|Án mạng chưa rõ|Học trò nghèo|Dấu vết tham ô|Chiếu chỉ gấp/)||[])[0];if(k){dem[k]=(dem[k]||0)+1;if(k!=='Việc của chức'&&!/Hai làng|Sổ thuế|Án mạng|Học trò|Dấu vết|Chiếu chỉ/.test(k)&&lich.length<40)lich.push('    năm '+(y+1)+' '+k+': '+t.slice(0,420))}
      const b=btns();let c=null;if(k==='Việc của chức')c=b[0];else if(k==='Đề bạt')c=b.find(x=>/Nhận chức/.test(x.textContent))||b[0];else if(k==='Điều đi nơi khác')c=b[0];else c=b[Math.floor(Math.random()*b.length)];if(c)c.click();else ad.closeModal();await sl(1)}}
  if(!S()||S().over)break;if(h.dead!=null){loi.push('gia chủ mất năm '+y);break}
  if(h.job!==lastJob){out.push('  ĐỔI NGHỀ năm '+(y+1)+': '+lastJob+'→'+h.job+' · '+(S().log||[]).slice(0,40).map(x=>x.t+' '+x.m).filter(z=>String(z).indexOf(h.given)>=0).join(' | ').slice(0,500));lastJob=h.job}const q=Q.qk(h);const hh=q.h[q.h.length-1];if(h.seat!==lastSeat||y%5===4)out.push(`  năm +${y+1}: ${h.job==='quan'&&h.seat?ad.tool.seatName(h.seat):h.job} bậc ${h.lv*2+(h.sg==null?1:h.sg)} · khảo ${hh?hh.sc+'/'+hh.tg:'-'} vượt ${q.v} · trí ${Math.round(h.tri)} thạo ${Math.round(h.m)} liêm ${Math.round(h.liem)}`);lastSeat=h.seat}
out.push('  nhật ký đề bạt: '+(S()?S().log:[]).filter(x=>/đề bạt|gác hồ sơ|chưa có ghế|chưa phê|gạt đi/.test(x.m)).slice(0,8).map(x=>x.t+' '+x.m).join(' | '));out.push('  promoWhy: '+(G.kc?'':'')+JSON.stringify(h.flags.noPromoUntil)+' S.t='+(S()?S().t:0));out.push('B. hộp gặp: '+JSON.stringify(dem));out.push(lich.join('\n'));
if(!S()){out.push('VÁN KẾT giữa chừng');out.push('lỗi: '+(loi.join('; ')||'không'));return out.join('\n')}
// C
if(h.job==='quan'&&h.seat){const s2=Q.capTren(h);S().queue=[];Q.dieu(h,s2,'kho');if(S().queue.length){ad.nextPopup();await sl(15);out.push('C. [qt_dieu] '+txt().slice(0,500));await bam(/Nhận lệnh/);out.push('    → '+txt().slice(-160)+' · ghế mới '+ad.tool.seatName(h.seat));await xong()}else out.push('C. không có ghế xa cùng bậc để điều')}
// D
const v=S().people.find(p=>p.id!==h.id&&p.dead==null&&G.age(p)>=16)||h;const vs={vo:v.vo,tri:v.tri};v.vo=160;v.tri=20;const kq=[];for(let i=0;i<8;i++){const K=G.voThiNhanh(v);kq.push((K.ok?'đỗ':'trượt')+' cấp'+K.cap)}v.tri=85;const kq2=[];for(let i=0;i<5;i++){const K=G.voThiNhanh(v);kq2.push((K.ok?'đỗ':'trượt')+' cấp'+K.cap)}Object.assign(v,vs);
out.push(`D. võ 160 trí 20: ${kq.join(', ')} · võ 160 trí 85: ${kq2.join(', ')}`);
// E
const w=S().people.find(p=>p.id!==h.id&&p.dead==null&&G.age(p)>=18&&p.id!==v.id)||v;w.job='quan_ngu';w.lv=3;w.merit=300;w.vo=120;w.tri=70;w.seat=null;w.away={type:'army',p:S().loc.p};Q.boVo(w);out.push(`E. Binh bộ bổ: ${w.seat?ad.tool.seatName(w.seat):'chưa có ghế'} · `+(S().log||[]).slice(0,3).map(x=>x.m).join(' | ').slice(0,300));
w.merit=900;w.flags.noPromoUntil=0;const lv0=w.lv;for(let i=0;i<4&&w.lv===lv0;i++){w.flags.noPromoUntil=0;Q.voXet(w)}out.push(`  thượng quan xét: cấp ${lv0}→${w.lv}`);
out.push('lỗi: '+(loi.join('; ')||'không'));return out.join('\n')})()
