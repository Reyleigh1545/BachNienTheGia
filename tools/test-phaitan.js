// TEST d.1.5.125 (phái đã tan không nhận người, Tin 76, 77): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-phaitan.js
// Cho tan mọi phái trừ một phái mỗi phe, rồi gọi các đường nhập phái: gh_nhap_mon, chuyển phái (gh_phai_thua…), gj_21 chiêu đồ, gj_lenh_bai. Không đường nào được đưa người vào phái đã tan.
// Kèm: gj_21 lời kể và lựa chọn nói cùng một phái.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));
const M=document.querySelector('#modal');const txt=()=>(M.textContent||'').replace(/\s+/g,' ').trim();
const L=S().wr.sects;const giu={};L.forEach(s=>{if(!giu[s.al]){giu[s.al]=s;s.tan=null}else s.tan=S().t});const tan=new Set(L.filter(s=>s.tan!=null).map(s=>s.id));
out.push('phái còn: '+Object.values(giu).map(s=>s.n+' ('+s.al+')').join(', ')+' · đã tan '+tan.size);
const h=S().people.find(p=>p.id===S().head);h.born=S().t-25*12;Object.assign(h,{vo:120,eq:80,suc:90});ad.setJob(h,'hiep');h.away={type:'jh',p:S().loc.p};
const goi=async(id,data)=>{S().queue=[];G.enqueue('ev',h.id,{ev:id,data:Object.assign({_force:1},data||{})});ad.nextPopup();await sl(10);return txt()};
const nut=()=>[...M.querySelectorAll('.choices [data-ch]')].map(b=>b.textContent.replace(/\s+/g,' ').trim());
// gh_nhap_mon
for(let i=0;i<20;i++){h.flags.ghs=null;h.flags.gh=0;const t=await goi('gh_nhap_mon');const B=nut();if(i===0)out.push('gh_nhap_mon: '+B.join(' | '));
  for(const s of L)if(tan.has(s.id)&&B.some(b=>b.indexOf(s.n)>=0))loi.push('gh_nhap_mon mời phái đã tan '+s.n);
  const bs=[...M.querySelectorAll('.choices [data-ch]')];if(bs[i%bs.length])bs[i%bs.length].click();await sl(5);if(h.flags.ghs&&tan.has(h.flags.ghs))loi.push('gh_nhap_mon đưa vào phái đã tan');ad.closeModal()}
// gj_21 chiêu đồ: lời kể và lựa chọn cùng phái, không phái tan
for(let i=0;i<15;i++){h.flags.ghs=null;h.flags.gh=0;S().t++;const t=await goi('gj_21');const B=nut();const ten=(L.find(s=>t.indexOf('Người của '+s.n)>=0)||{}).n;
  if(i===0)out.push('gj_21: '+t.slice(0,160));if(ten&&B[0]&&B[0].indexOf(ten)<0)loi.push('gj_21 lời kể '+ten+' mà lựa chọn '+B[0]);
  const bs=[...M.querySelectorAll('.choices [data-ch]')];if(bs[0])bs[0].click();await sl(5);if(h.flags.ghs&&tan.has(h.flags.ghs))loi.push('gj_21 đưa vào phái đã tan');ad.closeModal()}
// chuyển phái: tìm sự kiện có lựa chọn "Xin chuyển sang phái khác"
{const sc=giu.chinh;let vao=new Set();for(let i=0;i<30;i++){h.flags.ghs=sc.id;h.flags.gh=2;const t=await goi('gh_chien_ket',{s:sc.id,win:0});const bs=[...M.querySelectorAll('.choices [data-ch]')];const b=bs.find(x=>/chuyển sang phái khác/.test(x.textContent));if(!b){ad.closeModal();continue}b.click();await sl(5);vao.add(h.flags.ghs);ad.closeModal()}
  out.push('chuyển phái tới: '+[...vao].map(id=>(L.find(s=>s.id===id)||{}).n).join(', '));if([...vao].some(id=>tan.has(id)))loi.push('chuyển phái vào phái đã tan')}
// lệnh bài của phái đã tan
{const st=L.find(s=>tan.has(s.id));S().lenhbai=[{s:st.id,t:S().t,nm:st.n}];S().queue=[];G.enqueue('ev',h.id,{ev:'gj_lenh_bai',data:{}});h.job='nong';ad.nextPopup();await sl(10);const t=txt();out.push('lệnh bài phái đã tan: '+(/Lệnh bài nhập môn/.test(t)?'VẪN HIỆN':'không hiện'));if(/Lệnh bài nhập môn/.test(t))loi.push('lệnh bài phái đã tan vẫn hiện');ad.closeModal()}
out.push('LỖI: '+(loi.length?'\n  '+[...new Set(loi)].join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,5).join(' | '):'không'));return out.join('\n')})()
