// TEST d.1.5.128 (139 chỗ trừ tiền thẳng đổi sang fx quyDa, Tin 76, 77):
// node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html?re=<regex id>" tools/test-quy.js  (danh sách id: sự kiện chứa const _qN, xem commit d.1.5.128)
// Mọi nhánh lựa chọn có quyDa (kể cả chọn người qua go/cb): gọi thẳng, so công quỹ đổi thật với tổng dòng "Công quỹ" hiện ra.
(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(100);
const errs=[];window.addEventListener('error',e=>errs.push(e.message));
const GOC=structuredClone(G.S());const E=ad.EVENTS();
const nguon=f=>{try{return String(f)}catch(e){return ''}};
const coQ=e=>{let t=nguon(e.o)+nguon(e.x);if(Array.isArray(e.o))t+=e.o.map(o=>nguon(o.f)+nguon(o.y)+nguon(o.n)+nguon(o.go)).join('');return /quyDa/.test(t)};
const RE=new URLSearchParams(location.search).get("re");const L=E.filter(e=>RE?new RegExp(RE).test(e.id):coQ(e));
const doc=t=>{const v=t.replace(/\./g,'');let n=0;const g=v.match(/(\d+) vàng/),b=v.match(/(\d+) bạc/),d=v.match(/(\d+) đồng/);if(g)n+=g[1]*1e6;if(b)n+=b[1]*1e3;if(d)n+=+d[1];return n};
const dong=html=>{const T=String(html||'').replace(/<[^>]+>/g,'\n');let s=0,k=0;for(const m of T.matchAll(/Công quỹ ([+−-])\s*([^\n]+)/g)){s+=(m[1]==='+'?1:-1)*doc(m[2]);k++}return {s,k}};
const out=[],loi=[];let chay=0,co=0,bo=0;const daChay=new Set();
for(const e of L){for(let oi=0;oi<8;oi++){for(const br of ['f','y','n','go']){
  ad.setS(structuredClone(GOC));ad.closeModal();const S=G.S();S.t=700;S.money=5e6;S.fame=3000;S.queue=[];S.sched=[];S.war=null;
  const h=S.people.find(p=>p.id===S.head);Object.assign(h,{born:S.t-((e.age&&e.age[0]+2)||36)*12,job:((e.job&&window.D.JOBS[[].concat(e.job)[0]])?[].concat(e.job)[0]:h.job),lv:2,suc:80,tam:55,tri:75,vo:70,mi:65,eq:70,purse:0});
  let d={},o;try{if(typeof e.x==='function')e.x(h,d);o=typeof e.o==='function'?e.o(h,d):e.o}catch(x){break}
  if(!Array.isArray(o)||oi>=o.length)break;const opt=o[oi];if(!opt||typeof opt[br]!=='function')continue;
  const src=nguon(opt[br]);
  if(typeof opt.c==='function'){let ok=true;try{ok=!!opt.c(h,d)}catch(x){}if(!ok){bo++;continue}}
  const m0=S.money;let kq='';chay++;
  try{if(br==='go'){opt.go(h,d);await sl(5);const b=[...document.querySelectorAll('#modal [data-pk]')].find(x=>x.dataset.pk);if(!b){bo++;ad.closeModal();continue}b.click();await sl(5);kq=document.querySelector('#modal').innerHTML}else kq=opt[br](h,d)}
  catch(x){loi.push('LOI '+e.id+'#'+(oi+1)+br+' '+String(x&&x.message||x).slice(0,120));continue}
  ad.closeModal();const that=G.S().money-m0;const {s,k}=dong(kq);
  if(!k&&!that)continue;
  co++;daChay.add(e.id);const tol=Math.abs(that)>=1e5?1000:2;
  if(Math.abs(that-s)>tol)loi.push(`LỆCH ${e.id}#${oi+1}${br}: công quỹ đổi ${that}, dòng hiện ${s} (${k} dòng) :: ${String(kq).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,140)}`)}}}
out.push(`sự kiện có quyDa: ${L.length}, đã chạy ${daChay.size}; nhánh chạy ${chay}, so tiền ${co}, bỏ vì điều kiện ${bo}`);
out.push('Chưa chạy được: '+L.filter(e=>!daChay.has(e.id)).map(e=>e.id).join(' '));
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,5).join(' | '):'không'));return out.join('\n')})()
