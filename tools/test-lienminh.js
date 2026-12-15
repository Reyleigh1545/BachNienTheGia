// TEST d.1.5.130 (liên minh thật): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-lienminh.js
// 1. Ký mỗi năm theo mối đe dọa chung; mỗi nước tối đa hai đồng minh. 2. Bị đánh thì đồng minh giữ tín: cộng sức, tốn bạc, thêm mỏi.
// 3. Bỏ mặc: minh ước tan, uy tín giảm, cấm kết lại, thành nguyên cớ chiến tranh. 4. Đang bận chiến sự thì miễn. 5. Bên thắng: đồng minh thêm uy tín.
// 6. Răn đe. 7. Hai hộp người nhà: mọi lựa chọn đổi thật. 8. Bảng thế giới có mục Minh ước. 9. Tự chạy 40 năm.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const M=document.querySelector('#modal');const txt=()=>(M.textContent||'').replace(/\s+/g,' ').trim();const LM=window.BN_LM,D=window.D;
if(!LM)return 'KHÔNG CÓ BN_LM';const kt=G.kt.ensure();const xf=ad.xfn;const GOC=structuredClone(S());
const reset=()=>{ad.setS(structuredClone(GOC));ad.closeModal();const W=S().w;W.wars=[];W.lm=[];W.uyN={};W.lmCam={};W.lmBoi=[];S().queue=[];return W};
// cặp biên không có trieu: X bị Z đánh; đồng minh C của X (khác Z)
const B=D.BORDER;const bi=B.findIndex(b=>b[0]!=='trieu'&&b[1]!=='trieu');const Z=B[bi][0],X=B[bi][1];const C=Object.keys(S().kt.n).find(n=>n!==X&&n!==Z&&n!=='trieu');
const mkW=(a,b,i)=>{const W=S().w;const w={id:500+W.wars.length,i,a,b,why:'thử',since:S().t,until:S().t+400,front:[B[i][4],B[i][5]],chiem:{},gop:{},diem:0,next:S().t+999};W.wars.push(w);W.ph[i]=3;return w};
// 1
{const W=reset();for(const i in W.ten)W.ten[i]=65;let maxN=0;for(let y=0;y<15;y++){LM.nam();S().t+=12;for(const n in S().kt.n)maxN=Math.max(maxN,LM.dongMinh(n).length)}
 out.push(`1. 15 năm căng thẳng 65 mọi biên: ${W.lm.length} minh ước: ${W.lm.map(l=>LM.tenN(l.a)+'–'+LM.tenN(l.b)).join(', ')}; nhiều nhất ${maxN} đồng minh một nước`);
 if(!W.lm.length)loi.push('không ký minh ước nào');if(maxN>2)loi.push('một nước quá hai đồng minh');if(W.lm.some(l=>(S().w.wars||[]).some(w=>(w.a===l.a&&w.b===l.b)||(w.a===l.b&&w.b===l.a))))loi.push('đồng minh đánh nhau')}
// 2
{reset();LM.ky(X,C);const o=S().kt.n[C];o.bac=1e6;o.moi=0;S().w.uyN[C]=100;let vao=0,suc0=0,suc1=0,bac0=0,moi0=0;
 for(let k=0;k<8;k++){S().w.wars=[];const w=mkW(Z,X,bi);suc0=window.BN_CT.suc(X,{gop:{}},null,false);LM.thang();if((w.vien&&w.vien[X]||[]).some(v=>v.n===C&&!v.nua)){vao++;suc1=window.BN_CT.suc(X,w,null,false);bac0=o.bac;moi0=o.moi||0;LM.thang();LM.thang()}if(!LM.minhUoc(X,C))LM.ky(X,C)}
 out.push(`2. uy 100, khố đầy: 8 lần bị đánh, đồng minh đem quân ${vao}; sức ${LM.tenN(X)} ${suc0.toFixed(1)} → ${suc1.toFixed(1)}; hai tháng giúp tốn ${Math.round(bac0-o.bac)} lạng, mỏi ${moi0.toFixed(1)}→${(o.moi||0).toFixed(1)}`);
 if(vao<5)loi.push('đồng minh uy cao ít giữ tín');if(!(suc1>suc0+3))loi.push('đồng minh giúp không cộng sức');if(!(bac0>o.bac))loi.push('giúp không tốn bạc')}
// 3
{let boi=0,lan=0,u=null,cam=0,ly=null;for(let k=0;k<20;k++){reset();LM.ky(X,C);const o=S().kt.n[C];o.bac=-1e6;o.moi=90;S().w.uyN[C]=10;mkW(Z,X,bi);LM.thang();lan++;if(!LM.minhUoc(X,C)&&S().w.lmBoi.length){boi++;u=S().w.uyN[C];cam=Object.keys(S().w.lmCam).length;ly=LM.lyDo([X,C])}}
 out.push(`3. uy 10, khố âm, mỏi 90: ${boi}/${lan} lần bỏ mặc; lần bỏ mặc: uy còn ${u}, cấm ${cam} cặp, nguyên cớ ${JSON.stringify(ly)}`);
 if(boi<5)loi.push('ít bỏ mặc khi uy thấp, khố âm');if(ly&&!(ly.p>=0.5&&ly.why&&cam===1))loi.push('bội ước không thành nguyên cớ')}
// 4
{reset();LM.ky(X,C);const bj=B.findIndex(b=>(b[0]===C||b[1]===C)&&b[0]!==X&&b[1]!==X);if(bj>=0){mkW(B[bj][0],B[bj][1],bj);const w=mkW(Z,X,bi);LM.thang();const tin=S().w.news.slice(0,6).map(x=>x.m).join(' | ');
 out.push('4. đồng minh đang bận: '+(/đang bận chiến sự/.test(tin)?'được miễn':'KHÔNG')+' · minh ước còn '+!!LM.minhUoc(X,C));if(!/đang bận chiến sự/.test(tin)||!LM.minhUoc(X,C))loi.push('đồng minh bận chiến sự không được miễn')}else out.push('4. bỏ qua: không có biên phù hợp')}
// 5
{reset();LM.ky(X,C);S().kt.n[C].bac=1e6;S().w.uyN[C]=95;const w=mkW(Z,X,bi);LM.thang();if(!(w.vien&&w.vien[X]))LM.vao(w,X,C,false);S().w.uyN[C]=80;const u0=LM.uy(C);w.chiem={};w.diem=-30;xf.w_endWar(w,'thử');const h=(S().w.hu||[]).slice(-1)[0];
 out.push(`5. kết chiến tranh: thắng ${h&&LM.tenN(h.thang)}, uy đồng minh ${u0}→${LM.uy(C)}`);if(h&&h.thang===X&&!(LM.uy(C)>u0))loi.push('đồng minh bên thắng không thêm uy')}
// 6
{reset();const pair=[Z,X];let p0=0,p1=0;for(let k=0;k<40;k++)p0+=xf.w_cause(bi,5).p;const nb=Object.keys(S().kt.n).find(n=>n!==X&&n!==Z&&B.some(b=>(b[0]===n&&b[1]===Z)||(b[1]===n&&b[0]===Z)));
 if(nb){LM.ky(X,nb);for(let k=0;k<40;k++)p1+=xf.w_cause(bi,5).p;out.push(`6. nguyên cớ ${LM.tenN(Z)}–${LM.tenN(X)}: ${(p0/40).toFixed(2)} → có đồng minh giáp ${LM.tenN(Z)}: ${(p1/40).toFixed(2)}`);if(!(p1<p0-0.3))loi.push('đồng minh không răn đe')}}
// 7
const goi=async(c,id,data)=>{S().queue=[];G.enqueue('ev',c.id,{ev:id,data:Object.assign({_force:1},data)});ad.nextPopup();await sl(10);return txt()};
const bam=async i=>{const bs=[...M.querySelectorAll('.choices [data-ch]')];if(!bs[i])return null;bs[i].click();await sl(10);const t=txt();ad.closeModal();return t};
const quan=()=>{const h=S().people.find(p=>p.id===S().head);h.born=S().t-45*12;ad.setJob(h,'quan');h.lv=5;h.seat=h.seat||'x';h.purse=1e6;S().money=5e6;return h};
const nn=LM.nhaNat();const kia=Object.keys(S().kt.n).find(n=>n!==nn&&n!==Z&&n!==X);
for(let i=0;i<4;i++){reset();const h=quan();const t=await goi(h,'lm_su_ket',{a:nn,b:kia,z:Z});if(i===0)out.push('7a. '+t.slice(t.indexOf('Đi sứ'),t.indexOf('Đi sứ')+220));const r=await bam(i);
  out.push(`   #${i+1}: ${(r||'KHÔNG BẤM ĐƯỢC').slice(-140)} · minh ước ${!!LM.minhUoc(nn,kia)}`);if(!r)loi.push('lm_su_ket #'+(i+1)+' không bấm được');if(r&&/\(|\)/.test(r.replace(/\([^)]*(?:vàng|bạc|đồng)[^)]*\)/g,'')))loi.push('lm_su_ket có ngoặc')}
{const bk=B.findIndex(b=>b[0]!==nn&&b[1]!==nn);const ben=B[bk][1],dich=B[bk][0];
 for(let i=0;i<3;i++){reset();const h=quan();LM.ky(nn,ben);const w=mkW(dich,ben,bk);w.lmXet=1;const t=await goi(h,'lm_vien_binh',{w:w.id,n:nn,ben,dich});if(i===0)out.push('7b. '+t.slice(t.indexOf('Đồng minh xin'),t.indexOf('Đồng minh xin')+220));const r=await bam(i);
  out.push(`   #${i+1}: ${(r||'KHÔNG BẤM ĐƯỢC').slice(-150)} · viện ${JSON.stringify(w.vien||{})}, minh ước ${!!LM.minhUoc(nn,ben)}, uy ${LM.uy(nn)}`);if(!r)loi.push('lm_vien_binh #'+(i+1)+' không bấm được')}}
// 8
{reset();LM.ky(X,C);const html=(xf.w_situation||G.w_situation||(()=>''))();out.push('8. bảng thế giới có mục Minh ước: '+/Minh ước/.test(html||''));if(html&&!/Minh ước/.test(html))loi.push('bảng thế giới không có Minh ước')}
// 9
{ad.setS(structuredClone(GOC));S().queue=[];let ky=0,vao=0,boi=0,last=null;const seenW=new Set();
 for(let m=0;m<480;m++){try{ad.advance();ad.closeModal();S().queue=[]}catch(e){errs.push('advance '+e.message);break}
  const t=S().w.news[0];if(t&&t!==last){last=t;const s=t.m||'';if(/ký minh ước/.test(s))ky++;if(/giữ minh ước/.test(s))vao++;if(/bỏ mặc đồng minh/.test(s))boi++}
  for(const w of S().w.wars)seenW.add(w.id)}
 out.push(`9. 40 năm: ${seenW.size} cuộc chiến, ${ky} lần ký minh ước, ${vao} lần đồng minh giúp, ${boi} lần bỏ mặc; còn ${S().w.lm.length} minh ước`)}
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,6).join(' | '):'không'));return out.join('\n')})()
