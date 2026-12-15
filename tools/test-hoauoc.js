// TEST d.1.5.123 (hòa ước nhiều điều khoản, Tin 75): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-hoauoc.js
// 1. Ép chiến tranh trieu với một nước rồi kết thúc ở bốn thế thắng: điều khoản, tiền lương chuyển thật giữa hai quốc khố, tin có đủ điều khoản, không ngoặc đơn.
// 2. Đại Nguyễn thua nặng: con tin, công chúa là người thật trong hoàng tộc. 3. Mỗi năm: trả góp, cống, nợ khi khố âm, căng thẳng tăng, nguyên cớ chiến tranh mới.
// 4. Hết hạn con tin thì về. 5. hu_su_than, hu_quyen_gop: mọi lựa chọn chạy, đổi thật điều khoản và quốc khố. 6. Tự chạy 40 năm: đếm hòa ước, không lỗi.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const M=document.querySelector('#modal');const txt=()=>(M.textContent||'').replace(/\s+/g,' ').trim();const HU=window.BN_HU;const D=window.D;
if(!HU)return 'KHÔNG CÓ BN_HU';const kt=G.kt.ensure();const W=S().w;
const bi=D.BORDER.findIndex(b=>b[0]==='trieu'||b[1]==='trieu');const b=D.BORDER[bi];const ke=b[0]==='trieu'?b[1]:b[0];
const xf=ad.xfn;const endWar=xf.w_endWar;if(!endWar)return 'không có w_endWar';
const mkW=(chiemA,chiemB,a)=>{const w={id:999,i:bi,a:a||'trieu',b:a==='trieu'||!a?ke:'trieu',why:'thử',since:S().t-20,until:S().t+10,front:[b[4],b[5]],chiem:{},gop:{},diem:0};W.wars.push(w);W.ph[bi]=3;return w};
const khuOf=n=>Object.keys(D.PROV).filter(p=>D.PROV[p].nat===n);
// 1. bốn thế: ép bằng điểm diem lớn
for(const [ten,diem] of [['ngang',0],['hơn',4],['hơn rõ',7],['đè bẹp',14]]){W.hu=[];const A=kt.n.trieu,B=kt.n[ke];A.bac=50000;B.bac=40000;B.luong=200000;A.luong=200000;B.thu=60000;
  const w=mkW();w.diem=diem;const a0=A.bac,b0=B.bac,l0=B.luong;const news0=W.news.length;endWar(w,'sau nhiều trận giằng co');const h=W.hu[0];const tin=(W.news[0]||{}).m||'';
  out.push(`1. ${ten}: ${tin.slice(0,330)}`);out.push(`   thắng ${h&&h.thang} lv ${h&&h.lv} · khố trieu ${a0}→${A.bac}, ${ke} ${b0}→${B.bac}, lương ${ke} ${l0}→${B.luong}`);
  if(!h){loi.push(ten+': không có hòa ước');continue}
  {const m=/(\S+(?: \S+)?) cắt .+? cho (.+?) để cầu hòa/.exec(tin);const nhan=m&&Object.keys(D.NAT).find(n=>m[2].indexOf(D.NAT[n].n)===0);if(nhan&&nhan!==h.thang)loi.push(ten+': đất về '+nhan+' mà hòa ước cho '+h.thang+' thắng')}if(/\(/.test(tin))loi.push(ten+': tin có ngoặc đơn');if(!/Hòa ước định/.test(tin))loi.push(ten+': tin thiếu điều khoản');
  const thang=h.thang==='trieu'?A:B,thua=h.thang==='trieu'?B:A;if(!(a0+b0===A.bac+B.bac))loi.push(ten+': tổng bạc hai khố không giữ');if(h.lv>=1&&!(h.boi.tong>0))loi.push(ten+': thắng mà không bồi thường');
  if(diem>=7&&!h.cong)loi.push(ten+': thắng rõ mà không có cống')}
// 2. Đại Nguyễn thua đè bẹp: con tin, công chúa thật
{const f=S().dyn.fam||xf.famEnsure(S().dyn);f.tu.push(xf.famNew('tu',14,{st:'tu',tai:60,duc:60}));f.cong.push(xf.famNew('cong',17,{wed:null}));
 let co=0,ht=0;for(let k=0;k<12&&!(co&&ht);k++){W.hu=[];const w=mkW(null,null,ke);w.diem=14;endWar(w,`${D.NAT.trieu.n} không còn sức chống đỡ`);const h=W.hu[0];if(!h)continue;if(h.ct&&h.ct.id)co=h;if(h.ht&&h.ht.id)ht=h}
 const p=co&&f.tu.concat(f.vuong).find(x=>x.id===co.ct.id);out.push('2. con tin thật: '+(p?p.n+' st='+p.st+' về năm '+(co.ct.den/12|0):'KHÔNG')+' · hòa thân thật: '+(ht?(f.cong.find(x=>x.id===ht.ht.id)||{}).wed:'KHÔNG'));
 if(!p||p.st!=='contin')loi.push('không gửi hoàng tử thật làm con tin');if(!ht)loi.push('không gả công chúa thật');
 // 4. hết hạn thì về
 if(co){W.hu=[co];co.ct.den=S().t;const t0=S().t;xf.huNam();out.push('4. hết hạn: '+p.n+' st='+p.st+' · tin: '+((W.news[0]||{}).m||'').slice(0,120));if(p.st!=='tu')loi.push('con tin không về')}}
// 3. trả góp, nợ
{W.hu=[];const A=kt.n.trieu,B=kt.n[ke];A.bac=50000;B.bac=40000;B.thu=60000;const w=mkW();w.diem=14;endWar(w,'');const h=W.hu[0];
 const a1=A.bac,c1=h.boi.con;xf.huNam();out.push(`3. năm 1: còn nợ đền ${c1}→${h.boi.con}, khố trieu ${a1}→${A.bac}, nợ ${h.no}`);if(!(h.boi.con<c1&&A.bac>a1))loi.push('trả góp không chạy');
 B.bac=-200000;const t0=W.ten[bi];for(let i=0;i<5;i++)xf.huNam();const ly=HU.lyDo(['trieu',ke]);out.push(`   khố ${ke} âm: nợ ${h.no}, giận ${h.gian}, căng thẳng ${t0}→${W.ten[bi]}, nguyên cớ: ${ly&&ly.why}`);
 if(!(h.no>0&&h.gian>0&&W.ten[bi]>t0&&ly&&ly.why))loi.push('nộp thiếu không thành nợ, giận, nguyên cớ')}
// 5. sự kiện người nhà
{const h0=S().people.find(p=>p.id===S().head);Object.assign(h0,{tri:90,eq:80,purse:9e6});S().money=9e7;
 W.hu=[];const A=kt.n.trieu,B=kt.n[ke];A.bac=50000;B.bac=40000;B.thu=60000;const w=mkW();w.diem=7;endWar(w,'');const h=W.hu[0];
 const nn=D.PROV[S().loc.p].nat;out.push('5. nhà ở nước '+nn+', hòa ước '+h.thang+' thắng '+h.thua);
 const sk=ad.tool.seats().find(x=>{const Wh=G.seatWh(x.k);const T=G.seatTm(x.k);return Wh&&D.PROV[Wh.p].k==='kinh'&&T&&!T.mil&&(T.r||0)>=4});h0.job='quan';if(sk)ad.tool.seatForce(h0,sk.k);h0.job='quan';h0.lv=Math.max(h0.lv||0,4);
 for(let i=0;i<3;i++){S().queue=[];const con0=h.boi.con,p0=h.cong&&h.cong.pct;G.enqueue('ev',h0.id,{ev:'hu_su_than',data:{hu:h.id}});ad.nextPopup();await sl(10);const t=txt();if(i===0)out.push('   sứ thần: '+t.slice(0,220));
   const bs=[...M.querySelectorAll('.choices button,.opt')];if(!bs[i]){loi.push('hu_su_than thiếu lựa chọn '+i);continue}bs[i].click();await sl(20);const kq=txt();out.push(`   lựa chọn ${i}: ${kq.slice(-200)} · còn ${con0}→${h.boi.con}`);if(/undefined|NaN/.test(kq))loi.push('hu_su_than có undefined');if(h.boi.con===con0&&(!h.cong||h.cong.pct===p0))loi.push('hu_su_than lựa chọn '+i+' không đổi điều khoản');ad.closeModal()}
 // quyên góp: cho trieu thua
 W.hu=[];const w2=mkW(null,null,ke);w2.diem=14;kt.n.trieu.bac=-1000;endWar(w2,'');const h2=W.hu[0];
 for(let i=0;i<3;i++){S().queue=[];const b0=kt.n.trieu.bac;G.enqueue('ev',S().head,{ev:'hu_quyen_gop',data:{hu:h2.id}});ad.nextPopup();await sl(10);const t=txt();if(i===0)out.push('   quyên góp: '+t.slice(0,200));
   const bs=[...M.querySelectorAll('.choices button,.opt')];if(!bs[i]){loi.push('hu_quyen_gop thiếu lựa chọn '+i+' ('+t.slice(0,80)+')');continue}bs[i].click();await sl(20);const kq=txt();out.push(`   lựa chọn ${i}: ${kq.slice(-160)} · quốc khố ${b0}→${kt.n.trieu.bac}`);if(/undefined|NaN/.test(kq))loi.push('hu_quyen_gop có undefined');if(i<2&&!(kt.n.trieu.bac>b0))loi.push('góp bạc không vào quốc khố');ad.closeModal()}}
// 6. chiến tranh thật tự kết thúc
{W.wars=W.wars.filter(w=>w.id!==999);W.hu=[];W.ten[bi]=100;xf.w_startWar(bi);const w=W.wars.find(x=>x.i===bi);let m=0;while(W.wars.includes(w)&&m<80){try{ad.closeModal();S().queue.length=0;ad.advance()}catch(e){loi.push('chiến: '+e.message);break}m++}
 const h=(W.hu||[]).find(x=>[x.thang,x.thua].includes('trieu'));const tin=(W.news.find(n=>/^Hòa ước:/.test(n.m))||{}).m||'';out.push(`6a. chiến tranh thật ${m} tháng: ${tin.slice(0,260)}`);if(!W.wars.includes(w)&&!h)loi.push('chiến tranh thật kết thúc mà không có hòa ước')}
// 6b. tự chạy
{W.wars=W.wars.filter(w=>w.id!==999);W.hu=[];let so=0,dieu={boi:0,cong:0,ct:0,ht:0};const seen=new Set();const t0=S().t;
 for(let i=0;i<480;i++){try{ad.closeModal();S().queue.length=0;ad.advance()}catch(e){loi.push('chạy: '+e.message);break}for(const h of W.hu||[])if(!seen.has(h.id)){seen.add(h.id);so++;if(h.boi&&h.boi.tong)dieu.boi++;if(h.cong)dieu.cong++;if(h.ct)dieu.ct++;if(h.ht)dieu.ht++}}
 out.push(`6. tự chạy ${(S().t-t0)/12|0} năm: ${so} hòa ước ${JSON.stringify(dieu)}, đang còn ${(W.hu||[]).length}`);}
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,6).join(' | '):'không'));return out.join('\n')})()
