// TEST THẾ GIỚI CÓ KINH TẾ THẬT (d.1.5.85): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-thegioi.js
// Chạy NAM năm (mặc định 100), giữ người đầu sống, bấm ngẫu nhiên. Mỗi 10 năm in: dân, quốc khố, lương, quân, thuế từng nước; chiến tranh, xung đột;
// khu đói, dịch, ổ cướp; môn phái (đệ tử, kho, sức); số liệu triều đình; giá lúa, thu nhập ở khu nhà. Cuối: đếm chiến tranh theo nước, đói, dịch, loạn dân.
(async()=>{const G=BNTG,ad=G._adm,out=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(50);
const NAM=+(new URLSearchParams(location.search).get('nam')||100);const D=window.D;const S=()=>G.S();
const btns=()=>{const M=document.querySelector('#modal');return M?[...M.querySelectorAll('.choices button:not(:disabled), .choices .btn:not(:disabled), button[data-ok], [data-x]')]:[]};
async function xuLy(){let g=0;while((S().queue.length||ad.modalOpen())&&g++<40){if(!ad.modalOpen()){try{ad.nextPopup()}catch(e){S().queue.shift();continue}}if(!ad.modalOpen())continue;const b=btns();const ok=b.filter(x=>!/giải nghệ|Về nhà|từ quan|Nghỉ hưu/i.test(x.textContent));const k=ok.length?ok[Math.floor(Math.random()*ok.length)]:b[0];if(k)k.click();else ad.closeModal();await sl(1)}}
const h=S().people.find(p=>p.id===S().head);const loi=[];
const fm=v=>v>=1e6?(v/1e6).toFixed(2)+'tr':v>=1e3?Math.round(v/1e3)+'k':Math.round(v);
const dem={chien:{},xung:0,doi:0,dich:0,loan:0,tan:0,cuop0:0};let warSeen=new Set(),xungSeen=new Set();
const tl=()=>S().fz?S().fz.l.filter(f=>!f.chet&&window.BN_TL.LOAI[f.loai].nh==='cuop').length:0;
G.kt.ensure();dem.cuop0=tl();
const anh=y=>{const kt=S().kt;const T=G.kt.tong();const L=[`== năm ${y} ==`];
  for(const n in T){const t=T[n];L.push(`  ${n.padEnd(10)} khu ${t.khu} dân ${fm(t.dan).padStart(7)} khố ${fm(t.bac).padStart(7)} lương ${fm(t.luong).padStart(7)} quân ${fm(t.quan).padStart(6)} thuế ${t.thue} thu ${fm(t.thu)} chi ${fm(t.chi)}${t.no?' VỠ NỢ '+t.no:''}`)}
  const KK=kt.k;const doi=Object.keys(KK).filter(p=>KK[p].doi>0.08),dich=Object.keys(KK).filter(p=>KK[p].dich>0);
  L.push(`  khu đói: ${doi.map(p=>D.PROV[p].n+' '+Math.round(KK[p].doi*100)+'%').join(', ')||'-'} | dịch: ${dich.map(p=>D.PROV[p].n).join(', ')||'-'} | ổ cướp: ${tl()}`);
  const tr=Object.keys(KK).filter(p=>D.PROV[p].nat==='trieu');const av=k=>Math.round(tr.reduce((a,p)=>a+KK[p][k],0)/tr.length);
  L.push(`  Đại Nguyễn TB: thịnh ${av('thinh')} trật tự ${av('trat')} lòng dân ${av('long')} thủy lợi ${av('thuy')} | dyn qk ${S().dyn&&S().dyn.qk} dt ${S().dyn&&S().dyn.dt} loạn ${S().dyn&&S().dyn.loan}`);
  const hp=S().loc.p,x=KK[hp];L.push(`  nhà ở ${D.PROV[hp].n}: dân ${fm(x.dan)} kho/năm ăn ${(x.kho/x.can).toFixed(2)} sx/ăn ${(x.sx/x.can).toFixed(2)} thịnh ${x.thinh} trật tự ${x.trat} | giá lúa x${G.kt.giaMul(hp,'lua').toFixed(2)} thu nhập thợ x${G.kt.thuMul('tho').toFixed(2)} nông x${G.kt.thuMul('nong').toFixed(2)}`);
  L.push('  phái: '+(S().wr.sects||[]).map(sc=>`${sc.n.split(' ')[0]}(${sc.al[0]}) ${sc.ds}đt ${Math.round((sc.kho||0)/1000)}b s${sc.pow}`).join(' | '));
  L.push('  '+(G.kt.moTa(hp)||'').replace(/<[^>]+>/g,''));return L.join('\n')};
out.push(anh(0));
for(let m=0;m<NAM*12;m++){if(S().over){loi.push('hết ván tháng '+m);break}
  h.suc=Math.max(h.suc,80);h.ill=null;if(m%12===0)h.born=S().t-30*12;
  try{ad.advance()}catch(e){loi.push('advance '+e.message)}await xuLy();
  const W=S().w;(W.wars||[]).forEach(w=>{const k=w.a+'-'+w.b+'@'+(w.t0||w.since||w.start||'');if(!warSeen.has(k)){warSeen.add(k);dem.chien[w.a]=(dem.chien[w.a]||0)+1;dem.chien[w.b]=(dem.chien[w.b]||0)+1}});
  (W.xung||[]).forEach(x=>{const k=x.i+'@'+x.until;if(!xungSeen.has(k)){xungSeen.add(k);dem.xung++}});
  if(S().t%12===10){const KK=S().kt.k;for(const p in KK){if(KK[p].doi>0.08)dem.doi++;if(KK[p].dich>0)dem.dich++}}
  if((m+1)%120===0)out.push(anh((m+1)/12))}
const tin=(S().w.news||[]).slice(0,12).map(n=>'   · '+n.m).join('\n');
out.push(`TỔNG ${NAM} năm: cuộc chiến (đếm theo nước) ${JSON.stringify(dem.chien)} · số cuộc ${warSeen.size} · xung đột ${dem.xung} · khu-năm đói ${dem.doi} · khu-năm dịch ${dem.dich} · ổ cướp đầu ${dem.cuop0} cuối ${tl()}\nlỗi: ${loi.join('; ')||'không'}\ntin gần nhất:\n${tin}`);
return out.join('\n')})()
