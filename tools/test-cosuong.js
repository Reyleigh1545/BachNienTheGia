// TEST d.1.5.101: node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-cosuong.js · thử ba hậu quả mới của cờ suông: bao che lộ (cover), theo hội giáo bị tra (theoHoi), vào Thái y viện (yl_ket)
(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(100);const out=[],loi=[];
const S=()=>G.S();const xuLy=async()=>{for(let i=0;i<40&&ad.modalOpen();i++){const b=document.querySelector('#modal .opt:not([disabled]), #modal button.opt, #modal .choice');if(b)b.click();else ad.closeModal();await sl(5)}ad.closeModal()};
try{
 const L=G.alive().filter(p=>G.inClan(p)&&!G.isHead(p));const p=L[0]||G.alive().find(p=>G.inClan(p));
 /* 1. cover */
 p.flags.cover={k:'cambac',t:S().t};const cf0=S().fame;let lo=-1;
 for(let m=0;m<12*40&&lo<0;m++){try{ad.advance()}catch(e){loi.push('advance '+e.message);break}await xuLy();if(!p.flags.cover)lo=m}
 const dong=(S().log||[]).slice(0,400).map(x=>typeof x==='string'?x:(x.m||JSON.stringify(x))).find(s=>/bao che đã lộ/.test(s));
 out.push(`1. bao che: lộ sau ${lo} tháng; nhật ký: ${dong?String(dong).replace(/<[^>]+>/g,'').slice(0,120):'KHÔNG THẤY'}`);if(lo<0)loi.push('bao che không lộ sau 40 năm');
 /* 2. theoHoi */
 const TL=window.BN_TL;const f=TL&&TL.song&&TL.song().find(x=>TL.LOAI[x.loai]&&TL.LOAI[x.loai].nh==='giao');
 if(!f)out.push('2. theo hội: ván này không có hội giáo, bỏ qua');
 else{const q=G.alive().find(x=>G.inClan(x));q.flags.theoHoi=f.id;let n=0,bat=false;
  for(let y=0;y<60&&!bat;y++){const q0=S().queue.length;TL.year();n++;if(!q.flags.theoHoi){bat=S().queue.some(it=>it.type==='law'||it.k==='law'||JSON.stringify(it).includes('ta_giao'));break}}
  out.push(`2. theo hội ${f.n}: sau ${n} năm cờ ${q.flags.theoHoi==null?'đã gỡ':'còn'}; có vụ án tà giáo trong hàng đợi: ${bat}`);if(q.flags.theoHoi!=null)loi.push('theo hội 60 năm không bị tra');else if(!bat)loi.push('cờ gỡ mà không có vụ án')}
 /* 3. yl_ket vào Thái y viện */
 const E=ad.EVENTS().find(e=>e.id==='yl_ket');const y=G.alive().find(x=>G.inClan(x)&&G.age(x)>=20)||p;y.job='y';y.lv=1;y.away=null;
 const n=G.tie.ensure(y,{key:'thu_yl',vai:['quen'],nghe:'thầy thuốc già',age:70,main:'tri',tier:1,rel:20,why:'thầy'});const d={npc:n.id,sc:9,kind:'quan'};
 const o=E.o(y,d);const op=o.find(z=>/Thái y viện/.test(z.l));const mo=op&&op.c?op.c():true;
 out.push(`3. yl_ket: lựa chọn Thái y viện hiện: ${mo}; nguOpen: ${G.nguOpen(y)}`);
 if(mo){const kq=op.y(y,d);out.push('   kết quả: '+String(kq).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,140)+' · nghề '+y.job+', ghế '+(G.seatOf?G.seatOf(y):'?'));if(y.job!=='nguy'&&!/vừa có người khác/.test(kq))loi.push('vào Thái y viện mà nghề không đổi')}
}catch(e){loi.push('ngoại lệ '+e.message+' '+(e.stack||'').split('\n')[1])}
out.push('LỖI: '+(loi.length?loi.join('; '):'không'));document.title='KQ';console.log(out.join('\n'));return out.join('\n')})()
