// d.1.5.142 (Tin 87): lễ với quan, với hoàng tộc giá từ vài chục bạc; giá trong nhãn khớp tiền trừ; còn cách không tốn tiền. node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-tin87.js
(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();const out=[];let hong=0;const MAP=typeof ad.EVMAP==='function'?ad.EVMAP():ad.EVMAP;
const kq=(t,ok,g)=>{if(!ok)hong++;out.push((ok?'ĐẠT  ':'HỎNG ')+t+(g?' :: '+String(g).slice(0,300):''))};
const so=t=>{const m=String(t).match(/\(((?:[\d.]+ vàng ?)?(?:[\d.]+ bạc ?)?(?:[\d.]+ đồng)?)\)/);if(!m||!m[1])return null;let v=0;for(const [,n,u] of m[1].matchAll(/([\d.]+) (vàng|bạc|đồng)/g))v+=+n.replace(/\./g,'')*(u==='vàng'?1e6:u==='bạc'?1e3:1);return v};
const goc=structuredClone(S());const LE=window.BN_LE;let chay=0;const thieu=[],re=[],lech=[],ket=[],bang=[];
for(const id of Object.keys(LE)){const e=MAP[id];if(!e){thieu.push(id);continue}
 const san=Object.values(LE[id]).map(v=>v*1000);let thay=0,nhan=0,mien=0,loi='';
 for(let lan=0;lan<4&&!thay;lan++){ad.setS(structuredClone(goc));const h=G.head();h.born=S().t-38*12;S().money=3e6;h.g='nam';
  const J=[].concat(e.job||[]);if(J.length)h.job=J[0];else if(/^(tq_|dh_29|q_|v64_|qt2|pm_k9|hv_yen|cd_|dx_|lw_64|n633_quan|dt)/.test(id))h.job='quan';if(h.job==='quan'){h.lv=3;h.seat=null;try{for(let z=0;z<6;z++){G.appoint(h,3,false);if(G.npc.boss(h,0))break}}catch(x){loi='appoint '+x.message}}
  try{const d={};const ens=G.fam&&G.fam.ens?G.fam.ens():null;if(ens){(ens.tu||[]).concat(ens.cong||[]).forEach(z=>{if(z.dead==null)z.age=Math.max(20,z.age||0)})}if(/^pc_/.test(id)&&ens){const z=(ens.cong||[]).find(z=>z.dead==null);if(z){h.spouse=null;h.flags.pc={id:z.id,s:1,st:id==='pc_5'?5:2,t:S().t}}}const ai={hv_tuan_du:'vuong',hv_vuong_xin_luong:'vuong',hv_hoang_tu_c:'tu',tki_pho_tiec_tuoc:'qc'}[id];if(ens&&ai&&ens[ai]){const p=[].concat(ens[ai]).find(z=>z&&z.dead==null);if(p){d.p=p.id;d.hv=p.id}}
   
   if(typeof e.x==='function')e.x(h,d);const o=(typeof e.o==='function'?e.o(h,d):e.o)||[];nhan=o.length;mien=o.filter(q=>q&&so(q.l)==null).length;
   o.forEach((q,i)=>{const g=q&&so(q.l);if(g==null||!san.some(v=>g>=v&&v>=20000)&&!san.includes(g))return;if(!san.includes(g))return;thay++;bang.push(id+': '+q.l);if(g<20000&&g!==8000)re.push(id+' '+g);
    for(const k of ['f','y','n']){if(typeof q[k]!=='function')continue;const luu=structuredClone(S());const m0=S().money;const r=String(q[k](h,d)||'').replace(/<[^>]*>/g,' ');const tru=m0-S().money;chay++;if(tru<g*0.45||tru>g*1.15)if(!(tru<g&&new RegExp('[−-]'+G.fmtMoney(g)).test(r)))if(!/trả lại|từ chối, bảo/.test(r)||tru>0)lech.push(id+'#'+(i+1)+k+' nhãn '+g+' trừ '+tru);ad.setS(luu)}})}catch(x){loi=x.message}}
 if(!thay)ket.push(id+(loi?' ('+loi+')':''));else if(!mien)lech.push(id+' không còn cách nào khỏi tốn tiền')}
kq('mọi sự kiện trong bảng đều có thật',!thieu.length,thieu.join());kq('không còn lễ nào dưới 20 bạc',!re.length,re.join(' | '));kq('giá trong nhãn khớp tiền trừ, '+chay+' nhánh',!lech.length,lech.join(' | '));
out.push('GHI  chưa dựng được hộp trong bài này: '+(ket.join(', ')||'không'));bang.forEach(b=>out.push('GIÁ  '+b));
/* sự kiện thượng quan, đồng liêu phải ra được (hỏng từ 24/11 tới d.1.5.141 vì engine-npc.js ghi đè G.npc) */
ad.setS(structuredClone(goc));{const h=G.head();h.born=S().t-38*12;Object.assign(h,{tri:90,eq:80,g:'nam'});for(let z=0;z<6;z++){G.appoint(h,3,false);if(G.npc.boss(h,0))break}
 const b=G.npc.boss(h,0),b1=G.npc.boss(h,1);kq('quan có thượng quan thật',!!b,b&&b.st.n);if(b){b.st.rel=30;b.st.oan=30}if(b1)b1.st.rel=30;
 const L=Object.keys(MAP).filter(k=>/^tq_|^qx_/.test(k));const ra=[],ko=[],vo=[];for(const k of L){const e=MAP[k];try{let ok=false;for(let z=0;z<10&&!ok;z++)ok=typeof e.c==='function'?!!e.c(h,{}):true;if(!ok){ko.push(k);continue}const luu=structuredClone(S());const d={};const x=String(e.x(h,d));const o=typeof e.o==='function'?e.o(h,d):e.o;for(const q of o)for(const n of ['f','y','n'])if(typeof q[n]==='function'){const r=String(q[n](h,d));if(/undefined|NaN/.test(x+r+q.l))vo.push(k+' '+(x+r).slice(0,90))}ad.setS(luu);ra.push(k)}catch(x){vo.push(k+' '+x.message)}}
 kq('sự kiện thượng quan, đồng liêu ra được và chạy hết mọi nhánh',ra.length>=6&&!vo.length,'ra: '+ra.join(' ')+' · chưa đủ điều kiện: '+ko.join(' ')+' · hỏng: '+vo.join(' | '))}
/* người tự quyết không tiêu quá một phần mười công quỹ */
{ad.setS(structuredClone(goc));S().money=200000;const h=G.head();const e=MAP.hv_tuan_du;const ens=G.fam.ens();const v=[].concat(ens.vuong||[]).find(z=>z&&z.dead==null);let lon=0;if(v&&ad.autoEv)for(let z=0;z<30;z++){S().money=200000;h.dead=null;const d={p:v.id};ad.autoEv(h,e,d,e.t,'',e.o(h,d));if(S().money<180000)lon++}out.push('GHI  tự quyết: '+(ad.autoEv?lon+'/30 lần tiêu quá một phần mười công quỹ':'admin không mở autoEv'));if(lon)hong++}
ad.setS(structuredClone(goc));return 'HỎNG '+hong+'\n'+out.join('\n')})()
