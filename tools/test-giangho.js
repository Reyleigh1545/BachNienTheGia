// TEST GIANG HỒ PHẦN 1 (d.1.5.84): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-giangho.js
// A. 15 thế giới: số phái, chính phái >= 6, phái ở khu thật của Đại Nguyễn, có trong sổ thế lực, minh chủ NPC thật.
// B. Một người đi giang hồ 30 năm, bấm ngẫu nhiên, giữ sức: theo dõi danh xưng, phái, chức, nơi ở, chỗ ở, tiền tháng; đọc lời mọi hộp.
// C. Dựng tay: trưởng lão tranh chưởng môn, chưởng môn dự họp bầu, minh chủ mất thì bầu NPC, võ 200 thách đấu, chuyện ở quê bị chặn.
(async()=>{const G=BNTG,ad=G._adm,out=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(100);
const H=G.gh;const D=window.D;const R0=Math.random;const PP=id=>G.S().people.find(p=>p.id===id);
const txtOf=()=>{const M=document.querySelector('#modal');if(!M)return '';const c=M.cloneNode(true);c.querySelectorAll('.evband,.pbanner,.kinstrip').forEach(x=>x.remove());return (c.textContent||'').replace(/\s+/g,' ').trim()};
const btns=()=>{const M=document.querySelector('#modal');return M?[...M.querySelectorAll('.choices button:not(:disabled), .choices .btn:not(:disabled), button[data-ok], [data-x]')]:[]};
// mở hết hàng đợi, bấm theo hàm chọn; trả mảng [id, lời, nút]
async function xuLy(chon,maxN=30){const S=G.S();const log=[];let g=0;while((S.queue.length||ad.modalOpen())&&g++<maxN){let it=null;if(!ad.modalOpen()){it=S.queue[0];try{ad.nextPopup()}catch(e){log.push(['LOI',e.message]);S.queue.shift();continue}}
  if(!ad.modalOpen())continue;const id=it?(it.ev||(it.data&&it.data.ev)||it.kind):'?';const t=txtOf();const b=btns();let k=chon?chon(id,b,t):null;if(k==null||!b[k])k=Math.floor(R0()*b.length);const nut=b[k]?b[k].textContent.trim().slice(0,50):'';if(b[k])b[k].click();else ad.closeModal();
  await sl(5);const t2=ad.modalOpen()?txtOf():'';log.push([id,t.slice(0,420),nut,t2.slice(0,300)]);if(ad.modalOpen()&&!S.queue.length){const b2=btns();if(b2.length===1){b2[0].click()}}}return log}
// ---------- A ----------
{const st=[];const S=G.S();const n=[];for(let i=0;i<15;i++){ad.worldInit();delete S.fz;delete S.gh;window.BN_TL.ensure();const W=S.wr.sects;const ch=W.filter(x=>x.al==='chinh').length;
  const bad=W.filter(x=>!D.PROV[x.p]||D.PROV[x.p].nat!=='trieu').length,nofz=W.filter(x=>!H.fzOf(x)).length;const i2=H.mcInfo();const dup={};W.forEach(x=>dup[x.p]=(dup[x.p]||0)+1);
  n.push(W.length);st.push(`${W.length} phái (${ch} chính) lệch nước ${bad} thiếu sổ ${nofz} khu đông nhất ${Math.max(...Object.values(dup))} · minh chủ ${i2&&i2.x?i2.n+' ('+i2.sc.n+', võ '+i2.vo+')':'KHÔNG'}`)}
 out.push('A. THẾ GIỚI\n  '+st.join('\n  ')+'\n  số phái khác nhau: '+[...new Set(n)].join(', '))}
// ---------- B ----------
{const S=G.S();S.queue=[];S.money=200000;const h=PP(S.head);Object.assign(h,{vo:110,tri:60,eq:60,suc:95,fame:0});h.born=S.t-22*12;ad.setJob(h,'hiep');h.purse=5000;h.away={type:'jh',p:S.loc.p};
 const nam=[],dem={},doc={},loi=[];const CAM=/Về nhà|Phủi áo|giải nghệ|gác kiếm/i;
 for(let m=0;m<360;m++){if(!G.S()||G.S().over)break;h.suc=Math.max(h.suc,70);if(h.ill)h.ill=null;
   try{ad.advance()}catch(e){loi.push('advance '+e.message)}
   const L=await xuLy((id,b,t)=>{const ok=b.map((x,i)=>[x,i]).filter(([x])=>!CAM.test(x.textContent));return ok.length?ok[Math.floor(R0()*ok.length)][1]:0});
   L.forEach(([id,t,nut,t2])=>{dem[id]=(dem[id]||0)+1;if(!doc[id])doc[id]=t+' ⟶ ['+nut+'] '+t2});
   if(h.dead!=null){loi.push('chết tháng '+m);break}
   if(h.job!=='hiep'){loi.push('rời nghề ở tháng '+m+': '+h.job);break}
   if(m%36===35){const w=ad.whereP(h);nam.push(`${Math.floor(m/12)+1}n: ${H.ten(h)} | lv${h.lv} gh${h.flags.gh||0} ${h.flags.ghc||''} | võ ${Math.round(h.vo)} tiếng ${Math.round(h.fame)} | ở ${D.PROV[h.away.p]?D.PROV[h.away.p].n:h.away.p} (whereP ${w===h.away.p?'khớp':'LỆCH '+w}) | ${H.cho(h)} | túi ${Math.round(h.purse)} | tháng ${H.net(h)}`)}}
 out.push('B. MỘT NGƯỜI GIANG HỒ 30 NĂM\n  '+nam.join('\n  ')+'\n  lỗi: '+(loi.join('; ')||'không')+'\n  số hộp: '+Object.entries(dem).sort((a,b)=>b[1]-a[1]).map(x=>x.join(':')).join(' '));
 out.push('  LỜI CÁC HỘP (lần đầu):\n'+Object.entries(doc).map(([k,v])=>'   · '+k+': '+v).join('\n'))}
// ---------- C ----------
{const S=G.S();ad.closeModal();S.queue=[];const h=PP(S.head);if(h.dead!=null){out.push('C: người đầu đã mất, bỏ');return out.join('\n')}
 const ch=S.wr.sects.filter(x=>x.al==='chinh');const sc=ch.find(x=>H.mc()&&H.mc().sect!==x.id)||ch[0];const f=H.fzOf(sc);
 Object.assign(h,{vo:160,eq:90,fame:900});ad.setJob(h,'hiep');h.away={type:'jh',p:S.loc.p};h.flags.ghs=sc.id;h.flags.gh=3;h.flags.ghc='truonglao';h.flags.keCM=-999;f.chu.age=70;h.purse=1000;
 Math.random=()=>0.5;H.nam();Math.random=R0;const q1=S.queue.map(x=>x.ev||(x.data&&x.data.ev)).join(',');
 Math.random=()=>0.001;let L=await xuLy((id,b)=>0);Math.random=R0;
 out.push('C1. trưởng lão tranh chưởng môn: hàng đợi ['+q1+'] → '+L.map(x=>x[0]+': '+x[1]+' ⟶ ['+x[2]+'] '+x[3]).join(' || ')+'\n  sau: chức '+h.flags.ghc+', sổ thế lực chu.pc='+(H.fzOf(sc).chu.pc===h.id)+', danh xưng '+H.ten(h)+', ở '+D.PROV[h.away.p].n+' (núi phái ở '+D.PROV[sc.p].n+')');
 // bổng chưởng môn và việc vặt bị chặn
 G.gh.tien(h);out.push('  chưởng môn: chỗ ở '+H.cho(h)+', bổng '+H.bong(h)+', kiếm '+H.kiem(h)+', chi '+H.chiTieu(h)+', cao='+H.cao(h)+', tp_nhiem_vu đủ điều kiện='+ad.eligible(ad.EVMAP().tp_nhiem_vu,h)+', gh_bon_phan='+ad.eligible(ad.EVMAP().gh_bon_phan,h));
 // minh chủ NPC mất → hộp bầu
 const m0=H.mcInfo();const mf=m0&&m0.f;if(mf){const k=mf.duoi[0];mf.duoi=mf.duoi.slice(1);k.bac=0;mf.chu=k}
 S.queue=[];H.nam();const q2=S.queue.map(x=>x.ev||(x.data&&x.data.ev)).join(',');Math.random=()=>0.001;L=await xuLy((id,b)=>0);Math.random=R0;
 out.push('C2. minh chủ '+(m0?m0.n:'?')+' mất: hàng đợi ['+q2+'] → '+L.map(x=>x[0]+': '+x[1]+' ⟶ ['+x[2]+'] '+x[3]).join(' || ')+'\n  sau: isLord='+H.isLord(h)+' danh xưng '+H.ten(h)+' lv'+h.lv+' S.gh.lord='+(S.gh.lord===h.id)+' chỗ ở '+H.cho(h)+' tháng '+H.net(h)+' gh_minh_chu_viec đủ='+ad.eligible(ad.EVMAP().gh_minh_chu_viec,h));
 // thẻ hồ sơ
 out.push('  thẻ: '+H.card(h).replace(/<[^>]+>/g,' ').replace(/\s+/g,' '));
 // minh chủ người chơi rời võ lâm → bầu NPC
 h.away=null;h.job='none';S.queue=[];H.nam();const m1=H.mc();out.push('C3. minh chủ người chơi rời võ lâm → mc '+JSON.stringify(m1)+' ('+(H.mcInfo()?H.mcInfo().n:'-')+') · nhật ký: '+(S.log||[]).slice(0,3).map(e=>String(e.m||e.x||'').replace(/<[^>]+>/g,'')).join(' / '));
 // võ 200 thách đấu
 ad.setJob(h,'hiep');h.away={type:'jh',p:S.loc.p};h.flags.ghc=null;h.flags.ghs='none';h.flags.gh=0;h.vo=205;h.flags.thachMC=-999;S.queue=[];H.nam();const q4=S.queue.map(x=>x.ev||(x.data&&x.data.ev)).join(',');
 Math.random=()=>0.001;L=await xuLy((id,b)=>0);Math.random=R0;out.push('C4. võ 205 thách đấu: hàng đợi ['+q4+'] → '+L.map(x=>x[0]+': '+x[1]+' ⟶ ['+x[2]+'] '+x[3]).join(' || ')+'\n  sau: isLord='+H.isLord(h)+' '+H.ten(h)+' ở '+D.PROV[h.away.p].n+' chỗ '+H.cho(h));
 // chuyện ở quê: không ai ở nhà thì bỏ; có người lớn ở nhà thì chuyển
 S.queue=[];ad.enqueue('ev',h.id,{ev:'v6_qua_bieu',data:{}});L=await xuLy(()=>0);out.push('C5. chuyện ở quê khi nhà không còn ai: '+(L.length?L.map(x=>x[0]).join(','):'bị bỏ (đúng)'));
 const vo=G.mkSpouse(h,true);vo.away=null;S.queue=S.queue.filter(q=>q.kind!=='wed');ad.closeModal();ad.enqueue('ev',h.id,{ev:'v6_qua_bieu',data:{}});
 const n0=S.queue.length;try{ad.nextPopup()}catch(e){}const q5=S.queue.map(x=>(x.ev||(x.data&&x.data.ev))+'@'+(x.cid===vo.id?'vợ':x.cid===h.id?'người đi':x.cid)).join(',');out.push('    có vợ ở nhà: hàng đợi sau khi xét ['+q5+'] hộp đang mở: '+(ad.modalOpen()?txtOf().slice(0,120):'không'));ad.closeModal()}
return out.join('\n')})()
