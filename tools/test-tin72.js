// TEST d.1.5.116 (Tin 72, bốn ảnh họ Đồng): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-tin72.js
// 1. Trừ công quỹ thẳng thì hộp có dòng Công quỹ; trừ qua fx thì không thêm dòng trùng. 2. Vũ Minh Khải nói đúng người đã cứu.
// 3. Ở thành, quan không bị thách thi cày, gánh. 4. Lũ lụt ở thành không nói ruộng vườn, thóc giống. 5. Thương đoàn không gặp lại liền.
(async()=>{const G=BNTG,ad=G._adm,out=[],loi=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const M=document.querySelector('#modal');const txt=()=>(M.textContent||'').replace(/\s+/g,' ').trim();
const h=S().people.find(p=>p.id===S().head);Object.assign(h,{tri:90,eq:80,mi:60,vo:50,suc:90});h.born=S().t-33*12;S().money=5e6;const E=ad.EVENTS();
const bam=async(id,i,data)=>{S().queue=[];G.enqueue('ev',h.id,Object.assign({ev:id},data||{}));ad.nextPopup();await sl(20);const b=M.querySelectorAll('[data-ch]')[i||0];if(!b)return '';b.click();await sl(20);const r=(M.querySelector('.result')||{}).textContent||'';ad.closeModal();S().queue=[];return r.replace(/\s+/g,' ').trim()};
// 1. dòng tiền
const eT=E.find(x=>x.id==='v6_thach_tai');const oT=eT.o,cT=eT.c;eT.c=()=>true;eT.o=()=>([{l:'Trừ thẳng',f:c=>{G.S().money-=500;return 'Đã trừ.'}},{l:'Trừ qua fx',f:c=>'Đã trừ.'+G.fx(c,{money:-500})}]);
{const r1=await bam('v6_thach_tai',0);const r2=await bam('v6_thach_tai',1);eT.o=oT;eT.c=cT;const dem=s=>(s.match(/Công quỹ/g)||[]).length;
 out.push('1. trừ thẳng: '+r1+'\n   trừ qua fx: '+r2);if(dem(r1)!==1)loi.push('trừ thẳng không hiện dòng Công quỹ');if(dem(r2)!==1)loi.push('trừ qua fx bị hiện trùng dòng')}
// 2. Vũ Minh Khải
{const e=E.find(x=>x.id==='tki_vu_2');const con={id:'zz_bd',given:'Bảo Đoan',dead:null};S().people.push(Object.assign({},h,{id:'zz_bd',given:'Bảo Đoan',spouse:null,flags:{}}));
 S().tkinh=undefined;S().tkinh={m:{},clue:{},pho:{},dau:-1e9,np:{}};const T=S().tkinh;T.m.vu={d:{cuu:1,cuuAi:'zz_bd'},next:null,mo:S().t};let t1='';try{t1=e.x(h,{})}catch(er){t1='lỗi '+er.message}
 T.m.vu.d.cuuAi=h.id;let t2='';try{t2=e.x(h,{})}catch(er){t2='lỗi '+er.message}
 out.push('2. người khác cứu: '+t1.replace(/<[^>]*>/g,'')+'\n   chính mình cứu: '+t2.replace(/<[^>]*>/g,''));if(!/Bảo Đoan/.test(t1))loi.push('Khải không nhắc đúng người cứu');if(/Bảo Đoan/.test(t2))loi.push('nhắc nhầm khi chính mình cứu');S().people=S().people.filter(p=>p.id!=='zz_bd')}
// 3. thách thức
{const e=E.find(x=>x.id==='v6_thach_tai');const loc0=Object.assign({},S().loc);S().loc.t=2;const job0=h.job;const dem={};
 for(const [ten,job] of [['quan','quan'],['dân thành','nong']]){h.job=job;const k=new Set();for(let i=0;i<40;i++){const d={};e.x(h,d);k.add(d.k)}dem[ten]=[...k].join(',')}
 S().loc.t=0;h.job='nong';const k3=new Set();for(let i=0;i<60;i++){const d={};e.x(h,d);k3.add(d.k)}dem['dân quê']=[...k3].join(',');
 h.job=job0;Object.assign(S().loc,loc0);out.push('3. loại thách: '+JSON.stringify(dem));if(dem.quan!=='doi_cau')loi.push('quan vẫn bị thách thứ khác đối câu đối');if(/cay|ganh/.test(dem['dân thành']))loi.push('ở thành vẫn thi cày, gánh')}
// 4. lũ lụt ở thành
{const e=E.find(x=>x.id==='w63_dis_lu');const loc0=Object.assign({},S().loc);S().loc.t=2;const x=e.x(h,{sev:2}).replace(/<[^>]*>/g,'');const o=e.o(h,{sev:2}).map(q=>q.l);
 S().loc.t=0;const x2=e.x(h,{sev:2}).replace(/<[^>]*>/g,'');Object.assign(S().loc,loc0);
 out.push('4. ở thành: '+x+' | '+o.join(' / ')+'\n   ở quê: '+x2);if(/ruộng vườn|thóc giống/.test(x+o.join(' ')))loi.push('lũ ở thành vẫn nói ruộng vườn, thóc giống')}
// 5. thương đoàn
{const W=window.BN_WLO;let o=null;try{o=W.moi('buon')}catch(e){}if(o&&o.id==null)o=null;const lo=o?o.id:((W.ds&&W.ds()||[]).find(x=>x.loai==='buon')||{}).id;out.push('   đoàn thử: '+lo);const r1=await bam('wlo_buon',3,{data:{lo}});const r2=await bam('wlo_buon',3,{data:{lo}});out.push('5. thương đoàn lần 1: '+(r1?'hiện':'không')+' · lần 2 liền sau: '+(r2?'HIỆN':'bị chặn'));if(r2)loi.push('thương đoàn ra lại liền')}
out.push('LỖI: '+(loi.length?'\n  '+loi.join('\n  '):'không'));out.push('Lỗi trang: '+(errs.length?errs.slice(0,5).join(' | '):'không'));return out.join('\n')})()
