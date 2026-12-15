// TEST d.1.5.124 (bộ máy điều nhịp, Tin 75), mỗi lần chạy MỘT chế độ trên một trang mới (d.1.5.133):
//   node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html#nhip=bat" tools/test-nhip.js
//   node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html#nhip=tat" tools/test-nhip.js
// Không chạy hai chế độ nối nhau trên cùng một trang: có trạng thái ngoài S sót lại (như nước của từng khu ở D.PROV) làm lượt sau lệch. Số đo dao động theo ván, phải lấy trung bình nhiều lần chạy.
// 1. Hàm: nhà yên thì hệ số tăng, yên sáu tháng thì lần rút sau chỉ lấy sự kiện mở chuyện; dồn dập thì giảm.
// 2. Chơi tự động 30 năm, bấm thật mọi hộp: đo hộp mỗi năm, lệch chuẩn theo tháng, chuỗi tháng trống dài nhất,
//    số tháng dồn (từ 4 hộp), mạch của các sự kiện đời thường đã mở (entropy, mạch chiếm nhiều nhất). Không lỗi trang.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const NH=window.BN_NHIP;if(!NH)return 'KHÔNG CÓ BN_NHIP';const M=document.getElementById('modal');const F=ad.xfn;
// 1. hàm
{const s=S();s.nhip=null;NH.thang();const N=s.nhip;N.h=[];for(let i=7;i>=1;i--)N.h.push({t:s.t-i,n:0,nang:0});N.yen=6;const y=NH.thang();
 out.push(`1. yên 7 tháng: q=${N.q} hệ số ${y.mul.toFixed(2)} mở chuyện ${y.mo}`);if(!(y.mul>1&&y.mo))loi.push('nhà yên mà không tăng hoặc không mở chuyện');
 s.nhip=null;NH.thang();const N2=s.nhip;N2.h=[];for(let i=6;i>=1;i--)N2.h.push({t:s.t-i,n:6,nang:3});const d=NH.thang();out.push(`   dồn dập: q=${N2.q} hệ số ${d.mul.toFixed(2)}`);if(!(d.mul<1))loi.push('dồn dập mà không giảm');s.nhip=null}
const goc=structuredClone(S());
/* đếm mạch các sự kiện đời thường đã mở: bọc hàm ghi */
let dem={};const ghi0=F.nhipGhi;F.nhipGhi=(c,ev)=>{if(ev&&!ev.fixed&&!ev.arc&&!ev.ky){const m=NH.machOf(ev);dem[m]=(dem[m]||0)+1}return ghi0(c,ev)};
async function choi(tat,nam){ad.setS(structuredClone(goc));const s=S();s.nhipTat=tat;s.nhip=null;dem={};const t0=s.t;const hop=[];let tTr=-1,dung=0;
  while(S().t<t0+nam*12&&!S().over){let n=0;
    try{if(ad.modalOpen())ad.closeModal();ad.advance()}catch(e){loi.push('advance: '+e.message);break}
    for(let k=0;k<60;k++){if(!ad.modalOpen()){if(!S().queue.length)break;ad.nextPopup();if(!ad.modalOpen())break}
      const L=[...M.querySelectorAll('.choices [data-ch]:not(:disabled)')];const ok=M.querySelector('[data-ok]');
      const K=[...M.querySelectorAll('.choices button:not(:disabled)')];/* tang, kế vị, cưới, sinh không dùng data-ch (d.1.5.133) */
      if(L.length){L[Math.floor(Math.random()*L.length)].click();n++}else if(ok)ok.click();else if(K.length){K[Math.floor(Math.random()*K.length)].click();n++}else{const b=M.querySelector('button:not(:disabled)');if(b)b.click();else{ad.closeModal();break}}}
    /* đồng hồ đứng im: ghi lại trạng thái rồi dừng, đừng lặp mãi (d.1.5.133) */
    if(S().t===tTr){if(++dung>=40){const z=S();loi.push('thời gian đứng im ở tháng '+z.t+': hộp mở '+ad.modalOpen()+', chữ '+(M.textContent||'').replace(/\s+/g,' ').slice(0,200)+', hàng chờ '+JSON.stringify((z.queue||[]).slice(0,3)).slice(0,300)+', over '+z.over+', sống '+z.people.filter(p=>p.dead==null).length+', nút '+[...M.querySelectorAll('button')].map(b=>b.textContent.trim().slice(0,30)+(b.disabled?' khóa':'')).join('/'));break}}else{dung=0;tTr=S().t}
    hop.push(n);if(S().t%60===0)await sl(0)}
  let dai=0,cur=0,don=0;for(const n of hop){if(n===0){cur++;dai=Math.max(dai,cur)}else cur=0;if(n>=4)don++}
  const tong=Object.values(dem).reduce((a,v)=>a+v,0)||1;const H=-Object.values(dem).reduce((a,v)=>a+v/tong*Math.log2(v/tong),0);const top=Object.entries(dem).sort((a,b)=>b[1]-a[1])[0]||['',0];
  return {hop,dai,don,H,top:[NH.MACH[top[0]]||top[0],Math.round(top[1]/tong*100)],dem:Object.assign({},dem),moSo:(S().nhip||{}).moSo||0,nam:(S().t-t0)/12}}
const tb=a=>(a.reduce((x,y)=>x+y,0)/a.length*12).toFixed(1);
const sd=a=>{const m=a.reduce((x,y)=>x+y,0)/a.length;return Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/a.length).toFixed(2)};
const R={};const TAT=/nhip=tat/.test(location.hash);for(const [ten,t] of [TAT?['tắt',true]:['bật',false]]){const r=await choi(t,30);R[ten]=r;
  out.push(`2. ${ten} (${r.nam} năm): ${tb(r.hop)} hộp/năm, lệch chuẩn tháng ${sd(r.hop)}, tháng trống liền dài nhất ${r.dai}, tháng dồn từ 4 hộp ${r.don}; mạch: entropy ${r.H.toFixed(2)} bit, nhiều nhất ${r.top[0]} ${r.top[1]}%${t?'':', mở chuyện khi yên '+r.moSo+' lần'}`);
  out.push('   '+JSON.stringify(Object.fromEntries(Object.entries(r.dem).map(([k,v])=>[NH.MACH[k]||k,v]))))}
F.nhipGhi=ghi0;
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,6).join(' | '):'không'));return out.join('\n')})()
