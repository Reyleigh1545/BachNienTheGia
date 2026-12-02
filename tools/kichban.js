// TEST THEO HOÀN CẢNH như chủ dự án chơi (CLAUDE.md 0.17). Chạy:
//   node tools/run.js "file:///.../admin.html?kb=0-5" tools/kichban.js      (kb=chỉ số đầu-cuối, bỏ thì chạy hết; &nam=25 số năm; &doc=1 in lời các hộp để đọc)
// Mỗi hoàn cảnh dựng đúng thành phần rồi giữ nguyên (độc thân thì không cưới, không con thì không sinh), bấm lựa chọn ngẫu nhiên, ghi mọi hộp và tự bắt:
// lỗi chạy, chữ hỏng, lời kể nhắc người thân không có, chuyện quân cho nhà không có lính, chuyện quan cho nhà không có quan, đa thê, một chuyện lặp quá dày.
(async()=>{const G=BNTG,ad=G._adm,T=ad.t2,sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(150);
const Q=new URLSearchParams(location.search);const NAM=+(Q.get('nam')||25),DOC=Q.get('doc')==='1';
const GOC=structuredClone(G.S());
const KB=[
 {n:'một người nam, đường văn',ng:[{g:'nam',p:'van'}]},{n:'một người nữ, đường văn',ng:[{g:'nữ',p:'van'}]},
 {n:'một người nam, đường võ',ng:[{g:'nam',p:'vo'}]},{n:'một người nữ, đường võ',ng:[{g:'nữ',p:'vo'}]},
 {n:'một người nam, giang hồ',ng:[{g:'nam',p:'gh'}]},{n:'một người nữ, giang hồ',ng:[{g:'nữ',p:'gh'}]},
 {n:'vợ chồng không con',ng:[{g:'nam',p:'nong'}],cuoi:1,con:0},
 {n:'vợ chồng ít con',ng:[{g:'nam',p:'tho'}],cuoi:1,con:2},
 {n:'vợ chồng nhiều con',ng:[{g:'nam',p:'buon'}],cuoi:1,con:6},
 {n:'gia tộc một đường, văn',tuoi:48,ng:[{g:'nam',p:'van'}],cuoi:1,con:9,lon:[['nam','van'],['nam','van'],['nam','van'],['nữ','noi']]},
 {n:'gia tộc hai đường, văn và võ',tuoi:48,ng:[{g:'nam',p:'van'}],cuoi:1,con:9,lon:[['nam','van'],['nam','vo'],['nam','vo'],['nữ','van']]},
 {n:'gia tộc ba đường, văn, võ, giang hồ',tuoi:50,ng:[{g:'nam',p:'vo'}],cuoi:1,con:9,lon:[['nam','van'],['nam','vo'],['nam','gh'],['nữ','gh']]},
 {n:'gia tộc đa dạng nghề',tuoi:52,ng:[{g:'nam',p:'buon'}],cuoi:1,con:12,lon:[['nam','van'],['nam','vo'],['nam','gh'],['nam','nong'],['nữ','y'],['nữ','det'],['nam','tho'],['nam','chu']],dam:1}];
let [a,b]=(Q.get('kb')||'0-'+(KB.length-1)).split('-').map(Number);if(b==null||isNaN(b))b=a;
const JOB={van:'quan',vo:'quan_ngu',gh:'hiep',nong:'nong',tho:'tho',buon:'tieunhi',noi:'noi',y:'y',det:'det',chu:'chu'};
const song=S=>S.people.filter(p=>p.dead==null&&!p.left);
function nghe(c,p){const S=G.S();const j=JOB[p];c.school='nha';c.exam=null;if(G.setJob)G.setJob(c,j);else T.setJob(c,j);c.job=j;c.m=60;
  if(p==='van'){c.tri=95;c.eq=75;c.degree=3;c.lv=1;c.away=null;G.enqueue('office',c.id,{})}
  if(p==='vo'){c.vo=90;c.tri=70;c.suc=95;c.lv=0;c.merit=0;c.enlistT=S.t;c.away={type:'army'}}
  if(p==='gh'){c.vo=95;c.suc=95;c.mi=60;c.lv=0;c.purse=5000;c.away={type:'jh'}}}
function dung(k){ad.setS(structuredClone(GOC));ad.closeModal();const S=G.S();S.t=12;S.queue=[];S.sched=[];S.money=300000;
  const h=S.people.find(p=>p.id===S.head);const o=k.ng[0];Object.assign(h,{g:o.g,born:S.t-(k.tuoi||22)*12,spouse:null,parents:[],inLaw:false,flags:{},seen:{},habits:h.habits||[]});
  h.given=o.g==='nam'?'Trường Khanh':'Vân Thư';S.people=[h];nghe(h,o.p);const con=[];
  if(k.cuoi){const vo=G.mkSpouse(h,true);vo.born=S.t-((k.tuoi||22)-2)*12;h.love=vo.love=75;S.queue=S.queue.filter(q=>q.kind!=='wed')}
  (k.lon||[]).forEach(([g,p],i)=>{const vo=S.people.find(x=>x.id===h.spouse);const kid=ad.childOf(vo,h,g);kid.born=S.t-(18+i)*12;kid.surname=h.surname;S.people.push(kid);['tri','vo','mi','eq'].forEach(s=>kid[s]=Math.max(kid[s]||0,55));kid.suc=85;nghe(kid,p);con.push(kid)});
  return {S,h}}
const CAM_CUOI=/cưới|tục huyền|đón dâu|kết duyên|Nhận làm dâu|Đồng ý, định ngày|Gả đi|Đi ở rể|thành thân|nên duyên/i,CAM_NUOI=/nuôi|Đón .{0,20}về nhà|Nhận làm con/i,CAM_DUONG=/giải ngũ|từ quan|Từ chức|rửa tay|gác kiếm|Nghỉ hưu|bỏ nghề|đổi nghề|Về quê ở ẩn|cáo quan|Từ chối chức|Khép lại tại đây|Về nhà(?=Không|\s*$)/i;
const R=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function kiem(txt,c,k,S){const out=[];const t=txt;
  if(/undefined|NaN|\[object|\$\{|<\/?[a-z]+>/.test(t))out.push('chữ hỏng');
  if(/vợ lẽ|làm thiếp(?! nàng)|thứ thất|nạp thiếp/i.test(t)&&!/công tử/.test(t))out.push('đa thê');
  if(c){const n=R(c.given);const sp=S.people.find(p=>p.id===c.spouse&&p.dead==null);const cha=(c.parents||[]).some(i=>{const p=S.people.find(x=>x.id===i);return p&&p.dead==null&&!p.left});const kid=S.people.some(p=>(p.parents||[]).includes(c.id)&&p.dead==null&&!p.left);
    const B='(?![\\p{L}])';const m=re=>new RegExp(re,'iu').test(t);
    if(!sp&&(m('(vợ|chồng|phu quân|thê tử) (của )?'+n+B)||m('(?<![\\p{L}])(vợ con|vợ nhà|chồng nhà|vợ chồng '+n+')'+B)))out.push('nhắc vợ chồng khi không có');
    if(!cha&&(m('(cha mẹ|cha|mẹ) (của )?'+n+B)||m('(?<![\\p{L}])(cha mẹ già|mẹ già nhà|cha già nhà)')))out.push('nhắc cha mẹ khi không còn');
    if(!kid&&(m('(con|con trai|con gái|đứa con) (của )?'+n+B)||m('(?<![\\p{L}])(các con|đàn con|con cái trong nhà|con nhà '+n+'|bọn trẻ nhà)'+B)))out.push('nhắc con khi không có');
    if(c.g==='nữ'&&m('(?<![\\p{L}])(ông|anh|chàng|cậu) '+n+B))out.push('gọi nữ như nam');
    if(c.g!=='nữ'&&m('(?<![\\p{L}])(bà|chị|nàng|cô) '+n+B))out.push('gọi nam như nữ')}
  const coLinh=song(S).some(p=>p.job==='quan_ngu');const coQuan=song(S).some(p=>p.job==='quan');
  if(!coLinh&&/(đội của mình|thượng quan trong doanh|đơn vị của|ra trận|doanh trại của (ta|mình))/i.test(t))out.push('chuyện quân khi nhà không có lính');
  if(!coQuan&&/(nha môn của mình|công đường nơi mình|đồng liêu của|thượng quan của mình ở nha)/i.test(t))out.push('chuyện quan khi nhà không có quan');
  return out}
const tong=[];const T0=Date.now();
for(let i=a;i<=b&&i<KB.length;i++){const k=KB[i];const loi={},co={},lap={},loiJS=[],doc={};let hop=0,ket=0,thang=0,roiDuong=null;const doiNghe=[],chetLog=new Set(),cuoiHop=[];let jobCu=null,vuaBam='';
  let S,h;try{({S,h}=dung(k))}catch(e){tong.push('## '+i+' '+k.n+'\n  LỖI DỰNG: '+e.message+' '+String(e.stack).split('\n')[1]);continue}
  const gochead=h.id;const t1=Date.now();let cuoi=S;
  for(let thm=0;thm<NAM*12&&Date.now()-t1<45000;thm++){if(!G.S()||G.S().over)break;S=cuoi=G.S();
    /* giữ đúng thành phần */
    S.people.forEach(p=>{if(p.dead!=null)return;if(k.con===0||!k.cuoi){p.wantChild=false;p.preg=null}else if(!k.dam){const n=S.people.filter(q=>(q.parents||[]).includes(p.id)&&q.dead==null).length;if(n>=k.con){p.wantChild=false;if(p.preg)p.preg=null}else if(p.id===gochead||p.id===(S.people.find(q=>q.id===gochead)||{}).spouse)p.wantChild=true}});
    if(S.money<20000)S.money=100000; /* hết tiền thì tiếp, hoàn cảnh này không đo kinh tế */
    const t00=S.t;try{ad.advance()}catch(e){loiJS.push(e.message+' < '+String(e.stack).split('\n').slice(1,3).join(' '))}
    let g=0;while(G.S()&&(S.queue.length||ad.modalOpen())&&g++<24){let it=null;if(!ad.modalOpen()){it=S.queue[0];try{ad.nextPopup()}catch(e){loiJS.push(e.message+' | '+JSON.stringify(it).slice(0,100));S.queue.shift();continue}}
      const M=document.querySelector('#modal');if(!M||!ad.modalOpen())continue;
      const c=it&&it.cid?S.people.find(p=>p.id===it.cid):null;const tit=((M.querySelector('.evtitle b,.evtitle,h2')||{}).textContent||'?').trim().slice(0,60);
      const clone=M.cloneNode(true);clone.querySelectorAll('.evband,.pbanner,.kinstrip').forEach(x=>x.remove());const txt=(clone.textContent||'').replace(/\s+/g,' ').trim();
      const id=it?(it.ev||(it.data&&it.data.ev)||it.kind):null;if(id)vuaBam=id;
      if(it){hop++;lap[id]=(lap[id]||0)+1}
      const bad=kiem(txt,c,k,S);bad.forEach(x=>{const key=x+' | '+(id||tit);if(!co[key])co[key]={n:0,mau:(c?c.given+' '+c.g+' '+c.job+': ':'')+txt.slice(0,330)};co[key].n++});
      if(DOC&&it&&!doc[id])doc[id]=(c?'['+c.g+' '+Math.floor((S.t-c.born)/12)+'t '+c.job+'] ':'')+txt.slice(0,300);
      let btn=[...M.querySelectorAll('.choices button:not(:disabled), .choices .btn:not(:disabled), button[data-ok], [data-x]')].filter(x=>!x.disabled);
      let loc=btn.filter(x=>{const s=x.textContent;if(!k.cuoi&&CAM_CUOI.test(s))return false;if((k.con===0||!k.cuoi)&&CAM_NUOI.test(s))return false;return !CAM_DUONG.test(s)});
      if(loc.length>1)loc=loc.filter(x=>!x.matches('[data-x]'))||loc;
      const chon=(loc.length?loc:btn)[Math.floor(Math.random()*(loc.length||btn.length))];
      const nut=chon?chon.textContent.replace(/s+/g,' ').trim().slice(0,60):'đóng';cuoiHop.push((id||tit)+'['+nut.slice(0,40)+']');if(cuoiHop.length>6)cuoiHop.shift();if(chon)chon.click();else ad.closeModal();
      {const st=G.S();const hh=st&&st.people.find(p=>p.id===gochead);if(hh){if(jobCu==null)jobCu=hh.job;if(hh.job!==jobCu){doiNghe.push(Math.floor((st.t-hh.born)/12)+'t '+jobCu+'→'+hh.job+' sau ['+(id||tit)+'] bấm "'+nut+'"');jobCu=hh.job}}}}
    {const st=G.S();if(st)(st.log||[]).forEach(e=>{const s=String(e.m||e.x||e.s||e.msg||JSON.stringify(e)).replace(/<[^>]+>/g,'');if(/, hưởng [0-9]+ tuổi/.test(s))chetLog.add(s.slice(0,110))})}
    {const st=G.S();const hh=st&&st.people.find(p=>p.id===gochead);if(hh&&jobCu!=null&&hh.job!==jobCu){doiNghe.push(Math.floor((st.t-hh.born)/12)+'t '+jobCu+'→'+hh.job+' trong lượt tháng (hộp gần nhất: '+vuaBam+')');jobCu=hh.job}else if(hh&&jobCu==null)jobCu=hh.job}
    if(!G.S())break;
    if(G.S().t===t00){ket++;if(ket>6){const M=document.querySelector('#modal');loiJS.push('KẸT: '+(ad.modalOpen()?M.textContent.replace(/\s+/g,' ').slice(0,200):'hàng đợi '+JSON.stringify(G.S().queue[0]||null).slice(0,160)));break}}else{ket=0;thang++}
    if(!G.S())break;const hh=G.S().people.find(p=>p.id===gochead);if(!roiDuong&&hh&&hh.dead==null&&k.ng[0].p!=='noi'&&hh.job!==JOB[k.ng[0].p]&&!k.dam)roiDuong='người đầu đổi sang nghề '+hh.job+' ở tuổi '+Math.floor((G.S().t-hh.born)/12);
  }
  S=G.S()||cuoi;const hh=S.people.find(p=>p.id===gochead);const so=song(S);
  const day=Object.entries(lap).filter(([id,n])=>n>Math.max(6,Math.ceil(thang/36))&&!/^(preg|wed|office|promo|letter|namekid|school|birth|lt|wp|death)/.test(id)).sort((x,y)=>y[1]-x[1]).slice(0,8);
  const lines=['## '+i+' '+k.n,'  chạy '+Math.floor(thang/12)+' năm, '+hop+' hộp, '+Object.keys(lap).length+' loại | còn sống '+so.length+' (nghề: '+[...new Set(so.map(p=>p.job))].join(',')+') | người đầu '+(hh?(hh.dead!=null?'mất lúc '+Math.floor((hh.dead-hh.born)/12):'sống '+Math.floor((S.t-hh.born)/12))+' tuổi, '+hh.job+' bậc '+hh.lv:'?')+(roiDuong?' | '+roiDuong:'')+(S.over||!G.S()?' | HẾT VÁN':'')];
  {const tre=S.people.filter(p=>(p.parents||[]).includes(gochead)),sinh=S.people.filter(p=>p.born>12);const ch=S.people.filter(p=>p.dead!=null).map(p=>Math.floor((p.dead-p.born)/12));const di={};S.people.filter(p=>p.left&&p.dead==null).forEach(p=>di[p.left]=(di[p.left]||0)+1);lines.push('  người trong sổ '+S.people.length+' | con người đầu '+tre.length+' | sinh trong ván '+sinh.length+' | chết '+ch.length+' (tuổi '+ch.sort((x,y)=>x-y).join(',')+') | rời nhà '+JSON.stringify(di))}
  {const ds=[...chetLog].slice(0,14);if(ds.length)lines.push('  cái chết: '+ds.join(' ; '))}
  if(S.over||!G.S())lines.push('  lý do hết ván: hộp cuối '+cuoiHop.join(' > ')+' | nhật ký: '+(S.log||[]).slice(0,3).map(e=>String(e.m).slice(0,140)).join(' / '));
  doiNghe.slice(0,6).forEach(x=>lines.push('  đổi nghề: '+x));
  if(hh&&hh.dead!=null){const L=(S.log||[]).filter(e=>String(e.m||e.t||e.x||e).includes(hh.given)).slice(-3).map(e=>String(e.m||e.x||e.s||JSON.stringify(e)).replace(/<[^>]+>/g,''));const cd=((S.led&&(S.led.l||S.led))||[]);let lyDo='';try{const z=(Array.isArray(cd)?cd:Object.values(cd)).filter(e=>e&&e.k==='chet'&&(e.who||e.p||[]).includes(hh.id))[0];if(z)lyDo=JSON.stringify(z.d||z.data||z).slice(0,120)}catch(e){}lines.push('  lúc mất: '+(lyDo||'')+' | '+L.join(' / ').slice(0,300))}
  [...new Set(loiJS)].slice(0,5).forEach(e=>lines.push('  LỖI CHẠY: '+e.slice(0,300)));
  Object.entries(co).forEach(([k2,v])=>lines.push('  ? '+k2+' ×'+v.n+' :: '+v.mau));
  if(day.length)lines.push('  lặp dày: '+day.map(x=>x[0]+' ×'+x[1]).join(', '));
  if(DOC)Object.entries(doc).forEach(([id,s])=>lines.push('  · '+id+': '+s));
  tong.push(lines.join('\n'));if(Date.now()-T0>480000)break}
return 'KB::\n'+tong.join('\n')})()
