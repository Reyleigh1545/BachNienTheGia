/* Bách Niên Thế Gia v6.7.10-d9.10 · bảng admin (chỉ nạp ở admin.html, phải nạp TRƯỚC engine.js)
   - Hiện tỉ lệ thành của từng lựa chọn có gieo xúc xắc
   - Máy tự chọn: Cao / Vừa / Thấp / Ngẫu nhiên. Không bao giờ chọn lựa chọn không gieo nếu hộp có lựa chọn gieo.
     Hộp chỉ toàn lựa chọn không gieo: chạy thử từng lựa chọn (previewScore), Cao lấy cái lợi nhất, Vừa cái ở giữa, Thấp cái thiệt nhất.
   - Ép kết quả xúc xắc: thành, đại thành, bại, thảm bại
   - Bảng chỉnh gia tộc và người đang chọn, gọi thẳng một sự kiện, xem vì sao sự kiện không ra
   - Tự chơi N năm, chụp mốc và lùi về, xuất/nhập save, nạp save của bản thường, kiểm tra bất biến
   Save của trang admin nằm riêng (khóa bnthegia.*.adm), không đụng save của bản thường. */
(function(){
'use strict';
const CFG_KEY='bnthegia.adm.cfg';
const A=window.BN_ADMIN={odds:true,auto:'off',force:'none',delay:250,play:false,ui2:/[?&]ui=new/.test(location.search)}; /* v6.7.0-d9.2: giao diện và ảnh đại diện mới, thêm ?ui=old để tắt */
document.addEventListener('DOMContentLoaded',()=>document.body.classList.toggle('ui2',A.ui2));
try{Object.assign(A,JSON.parse(localStorage.getItem(CFG_KEY)||'{}'),{play:false})}catch(e){}
const saveCfg=()=>{try{localStorage.setItem(CFG_KEY,JSON.stringify({odds:A.odds,auto:A.auto,force:A.force,delay:A.delay}))}catch(e){}};

/* ---------- xúc xắc ---------- */
A.rollX=p=>{switch(A.force){
  case 'thanh':return p>0?p*0.5:-1;
  case 'dai':return -1;
  case 'bai':return p<1?p+(1-p)*0.4:2;
  case 'tham':return 2;
  default:return Math.random()}};

/* ---------- máy tự chọn ---------- */
const G=()=>window.BNTG,AD=()=>window.BNTG._adm;
const Mo=()=>document.getElementById('modal');
let pend=null;const later=(fn,ms)=>{clearTimeout(pend);pend=setTimeout(()=>{pend=null;fn()},ms==null?A.delay:ms)};
const mode=()=>A.auto!=='off'?A.auto:(A.play?'rand':null);
const median=a=>a[Math.floor((a.length-1)/2)];
function pickIdx(m,{c,ok,probs,evId,data,opts}){
  const cand=ok.map((o,i)=>i).filter(i=>!ok[i].go);
  if(!cand.length)return Math.floor(Math.random()*ok.length);
  const rolled=cand.filter(i=>probs[i]!=null);
  const choose=sorted=>m==='cao'?sorted[sorted.length-1]:m==='thap'?sorted[0]:m==='vua'?median(sorted):sorted[Math.floor(Math.random()*sorted.length)];
  if(rolled.length)return choose(rolled.slice().sort((a,b)=>probs[a]-probs[b]));
  if(evId){const base=opts.filter(x=>{try{return !x.c||x.c(c,data)}catch(e){return false}});
    const sc=cand.map(i=>{let s=null;try{s=AD().previewScore(evId,c.id,data,base.indexOf(ok[i]))}catch(e){}return {i,s:s==null?0:s}});
    return choose(sc.sort((a,b)=>a.s-b.s).map(x=>x.i))}
  return cand[Math.floor(Math.random()*cand.length)];
}
A.onChoice=info=>{const m=mode();if(!m)return;
  later(()=>{const b=Mo().querySelector(`.choices [data-ch="${pickIdx(m,info)}"]`);if(b)b.click()})};
A.onResult=()=>{if(!mode())return;later(()=>{const b=Mo().querySelector('[data-ok]');if(b)b.click()},Math.max(120,A.delay))};

/* ---------- tự chơi ---------- */
let target=0,loop=null,stuck={html:'',n:0};
let botLast=-1; /* d9.6: bot tự cưới cho người trưởng thành chưa vợ chồng mỗi năm (mặc định bật) để đo quy mô gia tộc đúng hơn; tắt bằng BN_ADMIN.marry=false */
function botMarry(g,S){if(A.marry===false||S.t%12!==5||botLast===S.t)return;botLast=S.t;try{g.alive().filter(p=>g.inClan(p)&&!p.inLaw&&!p.away&&g.age(p)>=20&&g.age(p)<=40&&!g.spouseOf(p)&&g.inMain(p)).forEach(p=>{if(Math.random()<0.5)g.mkSpouse(p,false)})}catch(e){}}
function playTick(){
  const g=G();if(!g)return;const S=g.S();
  botMarry(g,S);
  if(!S||S.over){stopPlay(S&&S.over?'Ván đã kết thúc.':'');return}
  if(AD().modalOpen()){
    if(pend)return;
    const M=Mo();const h=M.innerHTML.length+':'+(M.querySelector('h2')||{}).textContent;
    if(h===stuck.html){if(++stuck.n>60){stopPlay('Kẹt ở một hộp thoại, đã dừng tự chơi.');return}}else stuck={html:h,n:0};
    if(stuck.n<4)return; /* để onChoice/onResult xử lý trước */
    const b=M.querySelector('[data-ok]')||M.querySelector('.choices [data-ch]')||M.querySelector('.choices button:not(:disabled)')||M.querySelector('button.primary:not(:disabled)');
    if(b)b.click();return}
  if(S.t>=target){stopPlay('Đã tua xong.');return}
  for(let k=0;k<6&&S.t<target&&!S.queue.length&&!S.over;k++)AD().advance();
  AD().render();if(S.queue.length)AD().nextPopup();
}
function startPlay(years){const S=G().S();if(!S)return msg('Chưa có ván nào đang chơi.');
  target=S.t+Math.max(1,years)*12;A.play=true;AD().setRun(false);clearInterval(loop);loop=setInterval(playTick,40);msg(`Đang tự chơi tới tháng ${target}.`);draw()}
function stopPlay(t){A.play=false;clearInterval(loop);loop=null;clearTimeout(pend);pend=null;try{AD().save()}catch(e){}if(t)msg(t);draw()}

/* ---------- chụp mốc ---------- */
const snaps=[];
function snap(){const S=G().S();if(!S)return;snaps.unshift({t:S.t,at:new Date().toLocaleTimeString('vi-VN'),st:structuredClone(S)});if(snaps.length>10)snaps.pop();msg('Đã chụp mốc.');draw()}
function restore(i){const s=snaps[i];if(!s)return;stopPlay();AD().setS(structuredClone(s.st));msg('Đã lùi về mốc.');draw()}

/* ---------- save ---------- */
function exportSave(){const S=G().S();if(!S)return;const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([BNSER.enc(S)],{type:'application/json'}));a.download=`bntg-${S.surname||'save'}-thang${S.t}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function importSave(file){const r=new FileReader();r.onload=()=>{try{const st=AD().migrate(BNSER.dec(r.result));st.slot=st.slot||1;stopPlay();AD().setS(st);AD().save();msg('Đã nạp save.')}catch(e){msg('Không đọc được tệp: '+e.message)}};r.readAsText(file)}
function normalSlots(){const out=[];for(let n=1;n<=9;n++){const t=localStorage.getItem('bnthegia.v6.slot'+n);if(t)out.push(n)}return out}
function loadNormal(n){try{const st=AD().migrate(BNSER.dec(localStorage.getItem('bnthegia.v6.slot'+n)));st.slot=n;stopPlay();AD().setS(st);AD().save();msg(`Đã chép save ô ${n} của bản thường sang admin. Save gốc không bị đụng tới.`)}catch(e){msg('Không nạp được: '+e.message)}}

/* ---------- kiểm tra bất biến ---------- */
function audit(){const g=G(),S=g.S();if(!S)return [];const out=[];const P=g.P;const ST=['tri','vo','suc','mi','eq','tam','duyen','fame','purse','m'];
  if(!Number.isFinite(S.money))out.push('Công quỹ không phải số');if(!Number.isFinite(S.fame))out.push('Danh vọng gia tộc không phải số');
  S.people.filter(p=>p.dead==null).forEach(p=>{const n=g.nameOf(p);
    ST.forEach(k=>{if(p[k]!=null&&!Number.isFinite(p[k]))out.push(`${n}: ${k} = ${p[k]}`)});
    if(S.t-p.born<0)out.push(`${n}: tuổi âm`);
    if(p.spouse){const s=P(p.spouse);if(s&&s.dead==null&&s.spouse!==p.id)out.push(`${n}: vợ/chồng không đối xứng`)}
    if(p.hh&&!S.hh[p.hh])out.push(`${n}: ở hộ không tồn tại (${p.hh})`)});
  (S.books||[]).forEach(b=>{if(!S.hh[b.hh])out.push(`Sách "${b.n}" gắn hộ không tồn tại`)});
  if(!S.people.some(p=>p.id===S.head&&p.dead==null)&&S.people.some(p=>p.dead==null&&g.inClan(p)))out.push('Không có gia chủ còn sống');
  return out}

/* ---------- bảng chỉnh ---------- */
const PF=[['tri','Trí tuệ'],['vo','Võ lực'],['suc','Sức khỏe'],['mi','Mị lực'],['eq','EQ'],['tam','Tâm trạng'],['duyen','Cơ duyên'],['fame','Danh vọng'],['purse','Tiền riêng (đồng)'],['m','Thông thạo nghề'],['lv','Bậc nghề']];
const SKF=[['ql','Quản trị'],['muu','Mưu'],['khau','Khẩu tài'],['ky','Kỹ nghệ']];
const CF=[['money','Công quỹ (đồng)'],['fame','Danh vọng gia tộc'],['hung','Hưng thịnh'],['on','Ổn định']];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=(k,l,v)=>`<label class="adf"><span>${l}</span><input type="number" data-k="${k}" value="${v==null?'':Math.round(v*100)/100}"></label>`;
function applyEdit(root){const g=G(),S=g.S();if(!S)return;const c=g.P(AD().getSel());
  root.querySelectorAll('[data-k]').forEach(i=>{if(i.value==='')return;const v=+i.value;if(!Number.isFinite(v))return;const [o,k]=i.dataset.k.split('.');
    if(o==='clan')S[k]=v;else if(o==='p'&&c){if(k==='age')c.born=S.t-Math.round(v*12);else c[k]=v}else if(o==='sk'&&c){AD().ensurePersona(c);c.sk[k]=v}});
  AD().render();msg('Đã áp dụng.');draw()}

/* ---------- sự kiện ---------- */
let q='';
function findEv(){const L=AD().EVENTS();const s=q.trim().toLowerCase();if(!s)return [];
  return L.filter(e=>e.id.toLowerCase().includes(s)||String(e.t||'').toLowerCase().includes(s)).slice(0,40)}
function callEv(id){const g=G(),S=g.S();if(!S)return;const e=AD().EVMAP()[id];const c=g.P(AD().getSel());if(!e||!c)return msg('Chọn một người trong gia phả trước.');
  const data={_force:1};
  if(e.pair){const os=g.alive().filter(o=>o.id!==c.id&&!o.away&&(()=>{try{return e.pair(o,c)}catch(x){return false}})());if(!os.length)return msg('Không có người thứ hai phù hợp (pair).');data.oid=os[0].id}
  if(e.house||e.hg){const refs=g._v633.houseRefs();const r=e.house?refs.find(x=>x.t==='H'&&x.id===e.house):refs.find(x=>e.hg==='at'?x.at:e.hg?!x.at:true);
    if(!r)return msg('Không có nhà nào phù hợp ở gần để gọi sự kiện này.');if(e.house)data.h=e.house;else data.hr=r}
  g.enqueue('ev',c.id,{ev:id,data},true);if(!AD().modalOpen())AD().nextPopup();msg(`Đã gọi "${e.t}" cho ${g.nameOf(c)}.`)}
function whyEv(id){const g=G();const e=AD().EVMAP()[id];const c=g.P(AD().getSel());if(!e||!c)return msg('Chọn một người trong gia phả trước.');
  const w=AD().eligibleWhy(e,c);msg(w?`"${e.t}" không ra với ${g.nameOf(c)}: ${w}.`:`"${e.t}" đang đủ điều kiện với ${g.nameOf(c)}.`)}

/* ---------- giao diện ---------- */
let tab='chon',open=false,note='';
/* ---------- kho sự kiện (v6.5.4) ---------- */
const KF={d:'',tr:'',ra:'',who:'',q:'',sel:''};
const DOMN={life:'Đời sống',family:'Gia đình',economy:'Nghề và kinh tế',society:'Xã hội',education:'Học hành',government:'Quan trường',military:'Quân đội',jianghu:'Giang hồ',story:'Cốt truyện',encounter:'Kỳ ngộ',dynasty:'Hoàng quyền',unclassified:'Chưa phân loại'};
const TRN={random:'Ngẫu nhiên',fixed:'Cố định',arc:'Cốt truyện',encounter:'Kỳ ngộ'};
const RAN={common:'Thường',uncommon:'Ít gặp',rare:'Hiếm',very_rare:'Rất hiếm',unique:'Một lần',na:'Không áp dụng'};
const WHON={any:'Ai cũng gặp',army:'Quân ngũ',official:'Quan',trade:'Có nghề riêng',child:'Trẻ nhỏ',head:'Gia chủ'};
const kfList=()=>{const s=KF.q.trim().toLowerCase();return AD().EVENTS().filter(e=>{const m=e.meta||{};return (!KF.d||m.d===KF.d)&&(!KF.tr||m.tr===KF.tr)&&(!KF.ra||m.ra===KF.ra)&&(!KF.who||m.who===KF.who)&&(!s||e.id.toLowerCase().includes(s)||String(e.t||'').toLowerCase().includes(s))})};
function kfBody(){const L=AD().EVENTS();const cnt={};L.forEach(e=>{const m=e.meta||{};cnt[m.d]=(cnt[m.d]||0)+1});
  const opt=(o,cur)=>Object.entries(o).map(([k,v])=>`<option value="${k}" ${cur===k?'selected':''}>${v}</option>`).join('');
  const R=kfList();const e=KF.sel?AD().EVMAP()[KF.sel]:null;const m=e&&e.meta||{};
  return `<h4>Kho sự kiện · ${L.length} sự kiện</h4>
   <div class="adgrid">${Object.entries(DOMN).map(([k,v])=>`<div class="adf"><span>${v}</span><b>${cnt[k]||0}</b></div>`).join('')}</div>
   <div class="adrow"><select class="adsel" data-kf="d"><option value="">Mọi nhóm</option>${opt(DOMN,KF.d)}</select><select class="adsel" data-kf="tr"><option value="">Mọi cách kích hoạt</option>${opt(TRN,KF.tr)}</select></div>
   <div class="adrow"><select class="adsel" data-kf="ra"><option value="">Mọi độ hiếm</option>${opt(RAN,KF.ra)}</select><select class="adsel" data-kf="who"><option value="">Ai gặp cũng được</option>${opt(WHON,KF.who)}</select></div>
   <input class="adq" data-kfq type="search" placeholder="Tìm theo id hoặc tên" value="${esc(KF.q)}">
   <p class="admut">${R.length} sự kiện khớp. Bấm tên để xem chi tiết.</p>
   <div class="adlist">${R.slice(0,60).map(x=>`<div><span><button class="adlink" data-kfsel="${esc(x.id)}"><b>${esc(x.t||x.id)}</b></button> <small>${esc(x.id)} · ${DOMN[(x.meta||{}).d]||''} / ${esc((x.meta||{}).s||'')}</small></span></div>`).join('')}</div>
   ${e?`<h4>${esc(e.t||e.id)}</h4><p class="admut">id <b>${esc(e.id)}</b> · nhóm ${DOMN[m.d]||m.d} / ${esc(m.s)} · ${TRN[m.tr]||m.tr} · độ hiếm ${RAN[m.ra]||m.ra} · ai gặp: ${WHON[m.who]||m.who}${m.sit&&m.sit!=='any'?' · hoàn cảnh: '+esc(m.sit):''}</p>
   <p class="admut">trọng số w ${e.w==null?'(mặc định 1)':e.w} · cd ${e.cd==null?'(mặc định)':e.cd} · pcd ${e.pcd==null?'(mặc định 60)':e.pcd}${e.job?' · nghề '+esc(e.job.join(', ')):''}${e.lvr?' · cấp quân '+e.lvr.join('–'):''}${e.once?' · một lần':''}${e.age?' · tuổi '+e.age.join('–'):''}</p>
   <div class="adrow"><button class="btn small" data-ev="${esc(e.id)}">Gọi cho người đang chọn</button><button class="btn small" data-why="${esc(e.id)}">Vì sao chưa ra?</button></div>`:''}`}
const msg=t=>{note=t||'';const n=document.querySelector('#adm .adnote');if(n)n.textContent=note};
const seg=(name,cur,list)=>`<div class="adseg">${list.map(([v,l])=>`<button data-set="${name}" data-v="${v}" aria-pressed="${cur===v}">${l}</button>`).join('')}</div>`;
function body(){const g=G(),S=g&&g.S();
  if(tab==='chon')return `
    <label class="adck"><input type="checkbox" data-odds ${A.odds?'checked':''}> Hiện tỉ lệ thành ở hộp lựa chọn</label>
    <h4>Máy tự chọn</h4>${seg('auto',A.auto,[['off','Tắt'],['cao','Cao'],['vua','Vừa'],['thap','Thấp'],['rand','Ngẫu nhiên']])}
    <p class="admut">Cao, Vừa, Thấp xếp theo tỉ lệ thành; không chọn lựa chọn không gieo khi có lựa chọn gieo.</p>
    <h4>Ép kết quả xúc xắc</h4>${seg('force',A.force,[['none','Tự nhiên'],['thanh','Thành'],['dai','Đại thành'],['bai','Bại'],['tham','Thảm bại']])}
    <label class="adf"><span>Độ trễ mỗi lần bấm (ms)</span><input type="number" data-delay value="${A.delay}" min="0" step="50"></label>`;
  if(tab==='chinh'){if(!S)return '<p class="admut">Chưa có ván.</p>';const c=g.P(AD().getSel());if(c)AD().ensurePersona(c);
    return `<h4>Gia tộc</h4><div class="adgrid">${CF.map(([k,l])=>num('clan.'+k,l,S[k])).join('')}</div>
    <h4>${c?esc(g.nameOf(c))+' · '+g.age(c)+' tuổi · '+esc(g.jobName(c)):'Chưa chọn người'}</h4>
    ${c?`<div class="adgrid">${num('p.age','Tuổi',g.age(c))}${PF.map(([k,l])=>num('p.'+k,l,c[k])).join('')}${SKF.map(([k,l])=>num('sk.'+k,l,c.sk&&c.sk[k])).join('')}</div>`:''}
    <button class="btn small primary" data-apply>Áp dụng</button>
    <h4>Mưu đại sự (thử ba đường cướp ngôi)</h4>
    <div class="adrow"><button class="btn small" data-tsf="quyen">Quyền thần</button><button class="btn small" data-tsf="vo">Võ quan</button><button class="btn small" data-tsf="nghia">Khởi nghĩa</button></div>
    <div class="adrow"><button class="btn small" data-tsfast>Ép sang bước cuối</button><button class="btn small" data-tscrown>Lên ngôi ngay (thử hậu sử)</button></div>
    <p class="admut">Đường chọn sẽ bắt đầu ngay cho người đang chọn (hoặc gia chủ), không cần đủ địa vị. "Ép sang bước cuối" bỏ qua các bước giữa. Đang chạy thì thấy thước đo ở trang Gia tộc.</p>
    <h4>Gọi sự kiện cho người đang chọn</h4><input class="adq" type="search" placeholder="Tìm theo id hoặc tên sự kiện" value="${esc(q)}">
    <div class="adlist">${findEv().map(e=>`<div><span><b>${esc(e.t||e.id)}</b> <small>${esc(e.id)}${e.ky?' · kỳ ngộ':''}${e.arc||e.fixed?' · cốt truyện':''}</small></span><button data-ev="${esc(e.id)}">Gọi</button><button data-why="${esc(e.id)}">Vì sao?</button></div>`).join('')}</div>`}
  if(tab==='kho')return kfBody();
  if(tab==='dung')return dungBody();
  if(tab==='soi')return soiBody();
  if(tab==='arc'){if(!S)return '<p class="admut">Chưa có ván.</p>';const j=o=>esc(JSON.stringify(o,null,1));const arcs=Object.entries(S.arcs||{});
    return `<h4>Cốt truyện đang chạy / đã kết (ẩn với người chơi)</h4>${arcs.length?arcs.map(([k,v])=>`<pre style="white-space:pre-wrap;font-size:11px"><b>${esc(k)}</b> ${j(Object.assign({},v,{hist:undefined}))}</pre>`).join(''):'<p class="admut">Chưa có cốt truyện nào bắt đầu.</p>'}<h4>Hạt giống thế giới</h4><pre style="white-space:pre-wrap;font-size:11px">${j(S.wr||{})}</pre>`}
  if(tab==='tk'){if(!S)return '<p class="admut">Chưa có ván.</p>';const L=S.stat||[];const fm=g.fmtMoney||(v=>v);
    const rows=L.map((o,i)=>{const nx=L[i+1];const dm=(nx?nx.m0:S.money)-(o.m0||0);return `<tr><td>${o.y}</td><td>${o.pick}</td><td>${o.show}</td><td>${o.drop}</td><td>${o.auto}${o.big?` (${o.big})`:''}</td><td>${o.other}</td><td>${fm(Math.round(o.evm||0))}</td><td>${fm(Math.round(dm))}</td></tr>`}).reverse().join('');
    return `<h4>Hộp thoại theo năm (12 năm gần nhất)</h4>
    <div style="overflow:auto"><table style="width:100%;font-size:12px;border-collapse:collapse"><thead><tr><th>Năm</th><th>Bốc</th><th>Hiện</th><th>Bỏ</th><th>Tự quyết</th><th>Hộp khác</th><th>Tiền từ sự kiện</th><th>Công quỹ đổi</th></tr></thead><tbody>${rows||'<tr><td colspan="8">Chưa có số liệu</td></tr>'}</tbody></table></div>
    <p class="admut">Bốc: sự kiện đời thường được bốc. Hiện: hộp sự kiện thật sự mở cho người chơi, gồm cả sự kiện hẹn trước và cốt truyện. Bỏ: bốc rồi nhưng lúc mở không còn hợp lệ. Tự quyết: người ngoài quyền điều khiển tự chọn (trong ngoặc là số lần hiện hộp báo tin). Hộp khác: sinh, tử, thi cử, việc làm… Tiền từ sự kiện: tổng tiền công quỹ tăng giảm ngay khi chọn lựa chọn.</p>
    <h4>Gia quy</h4><p class="admut">Uy gia pháp ${Math.round(S.uy??50)} · ${(S.rules||[]).length} điều · tin đồn chưa lộ ${(S.rumor||[]).length}</p>`}
  const sl=normalSlots();
  return `<h4>Tự chơi</h4>${A.play?`<p>Đang chạy… tháng ${S?S.t:''} / ${target}</p><button class="btn small" data-stop>Dừng</button>`:
     `<div class="adrow"><input type="number" data-years value="10" min="1" style="width:5em"> năm <button class="btn small primary" data-play>Chạy</button></div>
     <p class="admut">Máy tự bấm mọi hộp. Kiểu chọn lấy theo mục "Máy tự chọn"; nếu đang Tắt thì chọn ngẫu nhiên.</p>`}
    <h4>Mốc</h4><button class="btn small" data-snap>Chụp mốc</button>
    <div class="adlist">${snaps.map((s,i)=>`<div><span>Tháng ${s.t} <small>${s.at}</small></span><button data-back="${i}">Lùi về</button></div>`).join('')}</div>
    <h4>Save</h4><div class="adrow"><button class="btn small" data-exp>Xuất JSON</button><label class="btn small">Nhập JSON<input type="file" accept=".json,application/json" data-imp hidden></label></div>
    ${sl.length?`<div class="adrow">Chép save bản thường: ${sl.map(n=>`<button class="btn small" data-norm="${n}">Ô ${n}</button>`).join('')}</div>`:''}
    <h4>Kiểm tra</h4><button class="btn small" data-audit>Kiểm tra bất biến</button>`}
/* ---------- d.1.5.83: Dựng hoàn cảnh và Soi lỗi ---------- */
const DZ={seatQ:'',loc:'',locT:'0',job:'',gh:'',sect:'',hunt:'',huntY:'30',path:'people.0',val:''};
const TL=()=>AD().tool;
const selP=()=>{const g=G();return g.P(AD().getSel())||g.P(g.S().head)};
const jobsOpt=()=>Object.keys((window.D&&window.D.JOBS)||{}).map(k=>`<option value="${k}" ${DZ.job===k?'selected':''}>${esc(((window.D.JOBS[k]||{}).n)||k)} (${k})</option>`).join('');
const provOpt=()=>Object.keys(window.D.PROV||{}).map(k=>`<option value="${k}" ${DZ.loc===k?'selected':''}>${esc(window.D.PROV[k].n)} (${k})</option>`).join('');
function seatList(){const s=DZ.seatQ.trim().toLowerCase();let L=TL().seats();if(s)L=L.filter(x=>(x.name+' '+x.pn+' '+x.k).toLowerCase().includes(s));return L.slice(0,40)}
function dungBody(){const g=G(),S=g.S();if(!S)return '<p class="admut">Chưa có ván.</p>';const c=selP();
  const sects=((S.wr||{}).sects||[]).map(x=>`<option value="${esc(x.id)}" ${DZ.sect===x.id?'selected':''}>${esc(x.n)} (${esc(x.id)})</option>`).join('');
  return `<h4>Người đang chọn: ${c?esc(g.nameOf(c))+' · '+g.age(c)+' tuổi · '+esc(g.jobName(c)):'chưa chọn'}</h4>
  <p class="admut">Nơi ở nhà: ${esc(window.D.PROV[S.loc.p].n)} · ${['làng','trấn','thành'][S.loc.t||0]}${S.journey?' · đang đi':''}</p>
  <h4>Nơi ở của cả nhà (không tốn phí)</h4>
  <div class="adrow"><select class="adsel" data-dz="loc"><option value="">Chọn tỉnh</option>${provOpt()}</select><select class="adsel" data-dz="locT"><option value="0" ${DZ.locT==='0'?'selected':''}>Làng</option><option value="1" ${DZ.locT==='1'?'selected':''}>Trấn</option><option value="2" ${DZ.locT==='2'?'selected':''}>Thành</option></select><button class="btn small" data-dzdo="loc">Dời</button></div>
  <h4>Ghế quan (đặt người chọn vào, đuổi người đang ngồi)</h4>
  <input class="adq" data-dzq type="search" placeholder="Tìm ghế theo tên, tỉnh" value="${esc(DZ.seatQ)}">
  <div class="adlist">${seatList().map(x=>`<div><span><b>${esc(x.name)}</b> <small>${esc(x.pn)} · ${x.mil?'võ':'văn'} ${x.mil?x.ar:x.r}${x.vac?' · trống':' · '+esc(x.hn)}</small></span><button data-dzseat="${esc(x.k)}">Đặt</button></div>`).join('')}</div>
  <div class="adrow"><button class="btn small" data-dzdo="leave">Cho người chọn thôi chức</button><button class="btn small" data-dzdo="spouse">Thêm vợ/chồng</button><button class="btn small" data-dzdo="head">Làm gia chủ</button><button class="btn small" data-dzdo="kill">Cho mất</button></div>
  <h4>Nghề</h4><div class="adrow"><select class="adsel" data-dz="job"><option value="">Chọn nghề</option>${jobsOpt()}</select><button class="btn small" data-dzdo="job">Đổi nghề</button></div>
  <h4>Giang hồ</h4><div class="adrow"><select class="adsel" data-dz="gh"><option value="">Bậc phái</option>${['0','1','2','3','4'].map(v=>`<option value="${v}" ${DZ.gh===v?'selected':''}>Bậc ${v}</option>`).join('')}</select><select class="adsel" data-dz="sect"><option value="">Phái</option>${sects}</select><button class="btn small" data-dzdo="gh">Đặt</button></div>
  <p class="admut">Đặt bậc phái và phái cho người chọn (và nghề Hiệp khách nếu bậc từ 1). Chỉ để dựng hoàn cảnh thử.</p>
  <h4>Tua tới khi gặp sự kiện</h4><div class="adrow"><input class="adq" data-dz="hunt" style="flex:1" type="text" placeholder="id sự kiện, ví dụ gh_dai_hoi" value="${esc(DZ.hunt)}"><input type="number" data-dz="huntY" value="${esc(DZ.huntY)}" style="width:4.5em"> năm <button class="btn small" data-dzdo="hunt">Tua</button></div>
  <p class="admut">Máy tự chọn theo mục "Tự chọn" (nếu đang Tắt thì ngẫu nhiên), dừng ngay khi hộp sự kiện đó hiện.</p>`}
const EVL=S=>S.evl||[];
function repeatReport(S,g){const by={};EVL(S).forEach(e=>{if(!Array.isArray(e)||e[2]!=='ev')return;const k=e[3];(by[k]=by[k]||{n:0,per:{}}).n++;by[k].per[e[1]]=(by[k].per[e[1]]||0)+1});
  const L=Object.entries(by).map(([k,v])=>({k,n:v.n,pm:Math.max(...Object.values(v.per)),t:((AD().EVMAP()[k]||{}).t)||''})).sort((a,b)=>b.n-a.n);return L}
function soiAudit(g,S){const out=[];const A=AD(),T=TL();const isOff=p=>p.job==='quan'||(p.job==='quan_ngu'&&!!p.seat);
  const hd=g.P(S.head);const L=S.loc;
  g.alive().filter(p=>g.inClan(p)).forEach(p=>{const n=g.nameOf(p),f=p.flags||{};
    if(isOff(p)&&p.seat){const w=A.seatWh(p.seat);const st=S.off&&S.off[p.seat];
      if(!st)out.push(`${n}: ghế ${p.seat} không có trong sổ ghế`);else if(st.holder!==p.id)out.push(`${n}: ghế ${T.seatName(p.seat)} ghi người khác (${st.holder}) đang ngồi`);
            if(w&&p.id!==S.head&&!p.away&&!p.pst&&p.hh===T.mainHH()&&w.p!==L.p&&!S.journey)out.push(`${n}: cùng nhà chính ở ${window.D.PROV[L.p].n} mà ghế ${T.seatName(p.seat)} ở ${window.D.PROV[w.p].n} (bị kéo theo nhà?)`)}
    if(p.id===S.head&&isOff(p)&&p.seat&&!S.journey){const w=A.seatWh(p.seat);if(w&&w.p!==L.p)out.push(`Gia chủ ${n}: ghế ${T.seatName(p.seat)} ở ${window.D.PROV[w.p].n}, nhà ở ${window.D.PROV[L.p].n}`);
      else if(w){const need=({H:1,A:1,G:1,F:2,C:2,P:2,K:2,B:2})[w.t]||1;if((L.t||0)<Math.min(need,({lang:1,bien:1})[window.D.PROV[L.p].k]!=null?1:2))out.push(`Gia chủ ${n}: giữ ghế cấp ${w.t} mà nhà ở ${['làng','trấn','thành'][L.t||0]}`)}}
    if(p.away&&p.away.type==='follow'){const o=g.P(p.away.of);if(!o||o.dead!=null)out.push(`${n}: đi theo người đã mất hoặc không còn`)}
    if(f.gh>=1&&p.job!=='hiep'&&!p.away)out.push(`${n}: bậc phái ${f.gh} mà nghề là ${g.jobName(p)}`);
    if((f.gh||0)>3)out.push(`${n}: bậc phái ${f.gh} (d.1.5.84 tối đa 3, minh chủ là ngôi riêng)`);
    if(p.job==='hiep'&&p.lv>=3&&!(g.gh&&g.gh.isLord(p)))out.push(`${n}: danh xưng Võ lâm minh chủ mà không giữ ngôi thật`);
    if(g.gh&&g.gh.isJh(p)){const w=A.whereP(p);if(p.away.p&&w!==p.away.p)out.push(`${n}: đi giang hồ ở ${p.away.p} mà whereP ra ${w}`);const sc=g.gh.sectOf(p);if(sc&&(f.gh||0)>=1&&p.away.p!==sc.p)out.push(`${n}: trong ${sc.n} mà không ở núi của phái`);if(f.ghc==='chuongmon'){const F=g.gh.fzOf(sc);if(!F||F.chu.pc!==p.id)out.push(`${n}: chức chưởng môn mà sổ thế lực không ghi`)}if((p.purse||0)<0&&g.gh.cao(p))out.push(`${n}: minh chủ hoặc chưởng môn mà túi âm ${p.purse}`)}
    if(f.gh&&f.ghs&&f.ghs!=='none'&&!((S.wr||{}).sects||[]).some(x=>x.id===f.ghs))out.push(`${n}: thuộc phái không có trong thế giới (${f.ghs})`)});
  if(g.gh){const m=g.gh.mc(),i=g.gh.mcInfo();if(!m)out.push('Võ lâm không có minh chủ');else if(m.k==='npc'&&(!i||!i.x))out.push(`Minh chủ NPC ${m.n} không còn là chưởng môn ${m.sect}`);const ch=(S.wr&&S.wr.sects||[]).filter(x=>x.al==='chinh').length;if(ch<6)out.push(`Chỉ có ${ch} chính phái (luật ít nhất 6)`);(S.wr&&S.wr.sects||[]).forEach(x=>{if(!g.gh.fzOf(x))out.push(`Phái ${x.n} không có trong sổ thế lực`);else if(x.boss!==g.gh.fzOf(x).chu.n&&S.t>14)out.push(`Phái ${x.n}: chưởng môn ghi ${x.boss}, sổ thế lực ${g.gh.fzOf(x).chu.n}`)})}
  /* d.1.5.85: thế giới có kinh tế thật: số âm, NaN, khu chết dân, nước vỡ nợ lâu */
  if(g.kt&&S.kt){for(const p in S.kt.k){const x=S.kt.k[p];const nm=(window.D.PROV[p]||{}).n||p;['dan','kho','thinh','trat','long','dat'].forEach(k=>{if(!isFinite(x[k]))out.push(`Khu ${nm}: ${k} không phải số (${x[k]})`)});if(x.dan<20000)out.push(`Khu ${nm} chỉ còn ${x.dan} dân`);if(x.kho<0)out.push(`Khu ${nm}: kho âm`)}
    for(const n in S.kt.n){const o=S.kt.n[n];if(!isFinite(o.bac)||!isFinite(o.quan))out.push(`Nước ${n}: quốc khố hoặc quân không phải số`);if(o.no>=4)out.push(`Nước ${n} vỡ nợ ${o.no} năm liền`)}}
  if(S.gh&&S.gh.lord){const o=g.P(S.gh.lord);if(!o||o.dead!=null)out.push('Minh chủ ghi trong sổ đã mất mà ngôi vẫn còn');else if(o.job!=='hiep')out.push(`Minh chủ ${g.nameOf(o)} không còn nghề Hiệp khách`)}
  return out}
function peopleTable(g,S){const A=AD();return `<div style="overflow:auto"><table style="width:100%;font-size:11px;border-collapse:collapse"><thead><tr><th>Tên</th><th>Tuổi</th><th>Nghề</th><th>Bậc</th><th>Ghế</th><th>Hộ</th><th>Ở</th><th>Away</th></tr></thead><tbody>${g.alive().filter(p=>g.inClan(p)).map(p=>{const w=A.whereP(p);return `<tr><td><button class="adlink" data-dzpick="${p.id}">${esc(g.nameOf(p))}</button></td><td>${g.age(p)}</td><td>${esc(g.jobName(p))}</td><td>${p.lv==null?'':p.lv}</td><td>${p.seat?esc(TL().seatName(p.seat)):''}</td><td>${esc(p.hh||'')}</td><td>${w?esc(window.D.PROV[w]?window.D.PROV[w].n:w):''}</td><td>${p.away?esc(p.away.type):''}</td></tr>`}).join('')}</tbody></table></div>`}
/* d.1.5.85: bảng kinh tế thế giới (người chơi không thấy số này) */
function worldTable(g,S){const T=g.kt.tong();const f=v=>v>=1e6?(v/1e6).toFixed(2)+' tr':v>=1e3?Math.round(v/1e3)+' k':Math.round(v);const KK=S.kt.k,PV=window.D.PROV;
  const rows=Object.keys(T).map(n=>{const t=T[n];return `<tr><td>${esc((window.D.NAT[n]||{}).n||n)}</td><td>${t.khu}</td><td>${f(t.dan)}</td><td>${f(t.bac)}</td><td>${f(t.luong)}</td><td>${f(t.quan)}</td><td>${t.thue}</td><td>${f(t.thu)}</td><td>${f(t.chi)}</td><td>${t.no||''}</td></tr>`}).join('');
  const khu=Object.keys(KK).filter(p=>PV[p].nat===PV[S.loc.p].nat).map(p=>{const x=KK[p];return `<tr><td>${esc(PV[p].n)}</td><td>${f(x.dan)}</td><td>${(x.kho/Math.max(1,x.can||1)).toFixed(2)}</td><td>${x.mua!=null?x.mua.toFixed(2):''}</td><td>${Math.round(x.doi*100)}</td><td>${x.thinh}</td><td>${x.trat}</td><td>${x.long}</td><td>${Math.round(x.thuy)}</td><td>${Math.round(x.thanh)}</td><td>${x.dich?'dịch':''}</td></tr>`}).join('');
  return `<h4>Thế giới (engine-tg.js)</h4><div style="overflow:auto"><table style="width:100%;font-size:11px;border-collapse:collapse"><thead><tr><th>Nước</th><th>Khu</th><th>Dân</th><th>Khố (bạc)</th><th>Lương</th><th>Quân</th><th>Thuế</th><th>Thu</th><th>Chi</th><th>Vỡ nợ</th></tr></thead><tbody>${rows}</tbody></table>
  <table style="width:100%;font-size:11px;border-collapse:collapse;margin-top:6px"><thead><tr><th>Khu (nước nhà)</th><th>Dân</th><th>Kho/năm ăn</th><th>Mùa</th><th>Đói %</th><th>Thịnh</th><th>Trật tự</th><th>Lòng dân</th><th>Thủy lợi</th><th>Thành</th><th></th></tr></thead><tbody>${khu}</tbody></table>
  <p class="admut">Phái: ${(S.wr&&S.wr.sects||[]).map(sc=>`${esc(sc.n)} ${sc.ds} đệ tử, kho ${Math.round((sc.kho||0)/1000)} bạc, thu ${sc.thu||0} chi ${sc.chi||0}, sức ${sc.pow}`).join(' · ')}</p></div>`}
function pathGet(S,path){return path.split('.').filter(Boolean).reduce((o,k)=>o==null?o:o[k],S)}
function soiBody(){const g=G(),S=g.S();if(!S)return '<p class="admut">Chưa có ván.</p>';const c=selP();
  const base=audit().concat(soiAudit(g,S));const rep=repeatReport(S,g).slice(0,18);
  const mine=c?EVL(S).filter(e=>Array.isArray(e)&&e[1]===c.id&&e[2]==='ev').slice(-25).reverse():[];
  let jv='';try{const v=pathGet(S,DZ.path);jv=v===undefined?'(không có)':JSON.stringify(v,(k,x)=>typeof x==='function'?'[hàm]':x,1)}catch(e){jv='Lỗi: '+e.message}
  return `<h4>Lỗi và điều bất thường (${base.length})</h4>${base.length?`<div class="adlist">${base.slice(0,40).map(x=>`<div><span>${esc(x)}</span></div>`).join('')}</div>`:'<p class="admut">Không thấy.</p>'}
  <h4>Sự kiện lặp nhiều (tổng số lần, một người gặp nhiều nhất)</h4><div class="adlist">${rep.map(r=>`<div><span><b>${esc(r.t||r.k)}</b> <small>${esc(r.k)} · ${r.n} lần · một người ${r.pm} lần</small></span><button data-ev="${esc(r.k)}">Gọi</button></div>`).join('')||'<div><span>Chưa có nhật ký popup.</span></div>'}</div>
  <h4>Sự kiện gần đây của ${c?esc(g.nameOf(c)):'người chọn'}</h4><div class="adlist">${mine.map(e=>`<div><span><small>tháng ${e[0]} · ${esc(e[3])}${e[4]?' · '+esc(String(e[4]).slice(0,40)):''}</small></span></div>`).join('')||'<div><span>Không có.</span></div>'}</div>
  <h4>Gia tộc</h4>${peopleTable(g,S)}
  ${g.kt&&S.kt?worldTable(g,S):''}
  <h4>Xem và sửa trạng thái ván</h4><div class="adrow"><input class="adq" data-dz="path" style="flex:1" type="text" placeholder="people.0.flags hoặc gh hoặc wr.sects.0" value="${esc(DZ.path)}"><button class="btn small" data-dzdo="view">Xem</button></div>
  <pre style="white-space:pre-wrap;font-size:11px;max-height:220px;overflow:auto">${esc(jv.slice(0,4000))}</pre>
  <div class="adrow"><input class="adq" data-dz="val" style="flex:1" type="text" placeholder='Giá trị mới dạng JSON, ví dụ 150 hoặc "hophap" hoặc null' value="${esc(DZ.val)}"><button class="btn small" data-dzdo="set">Gán vào đường dẫn</button></div>
  <p class="admut">Đường dẫn bắt đầu từ trạng thái ván (S). Gán chỉ đổi giá trị cuối; mọi sai sót thuộc về người sửa.</p>`}
let huntT=null;
function huntEv(id,years){const g=G(),S=g.S();if(!S)return msg('Chưa có ván.');if(!AD().EVMAP()[id])return msg('Không có sự kiện '+id);
  const from=EVL(S).length,end=S.t+years*12;stopPlay();clearInterval(huntT);if(A.auto==='off'){A.auto='rand'}
  A.play=true;AD().setRun(false);clearInterval(loop);target=end;
  loop=setInterval(()=>{const s=G().S();if(!s||s.over){stopPlay('Ván kết thúc.');return}
    const hit=EVL(s).slice(from).some(e=>Array.isArray(e)&&e[3]===id);
    if(hit||(AD().modalOpen()&&(Mo().innerHTML||'').length&&0)){stopPlay(`Đã gặp "${id}" ở tháng ${s.t}.`);return}
    playTick();if(!A.play&&!hit)return},40);
  msg(`Đang tua tìm "${id}" tối đa ${years} năm.`);draw()}
function dzDo(what,el){const g=G(),S=g.S();if(!S)return;const c=selP();const T=TL();let r='';
  try{switch(what){
    case 'loc':if(!DZ.loc)return msg('Chọn tỉnh.');r=T.setLoc(DZ.loc,+DZ.locT)||`Đã dời cả nhà tới ${window.D.PROV[DZ.loc].n}.`;break;
    case 'leave':if(!c)return;r=T.leave(c)||`${g.nameOf(c)} thôi chức.`;break;
    case 'spouse':if(!c)return;g.mkSpouse(c,false);r='Đã thêm vợ/chồng.';break;
    case 'head':if(!c)return;r=T.head(c)||'Đã đổi gia chủ.';break;
    case 'kill':if(!c)return;r=T.kill(c)||'Đã cho mất.';break;
    case 'job':if(!c||!DZ.job)return msg('Chọn người và nghề.');r=T.setJob(c,DZ.job)||`Đã đổi nghề thành ${DZ.job}.`;break;
    case 'gh':if(!c)return;c.flags=c.flags||{};const v=+DZ.gh;if(DZ.gh===''||!Number.isFinite(v))return msg('Chọn bậc.');c.flags.gh=v;if(DZ.sect)c.flags.ghs=DZ.sect;if(v>=1&&c.job!=='hiep'){T.setJob(c,'hiep')}r=`Đã đặt bậc phái ${v}${DZ.sect?', phái '+DZ.sect:''}.`;break;
    case 'hunt':huntEv(DZ.hunt.trim(),Math.max(1,+DZ.huntY||30));return;
    case 'view':draw();return;
    case 'set':{const parts=DZ.path.split('.').filter(Boolean);if(!parts.length)return msg('Nhập đường dẫn.');let v;try{v=JSON.parse(DZ.val)}catch(e){return msg('Giá trị không phải JSON hợp lệ.')}
      const last=parts.pop();const o=parts.reduce((a,k)=>a==null?a:a[k],S);if(o==null)return msg('Đường dẫn không tồn tại.');o[last]=v;r=`Đã gán ${DZ.path} = ${DZ.val}.`;break}
  }}catch(e){r='Lỗi: '+e.message}
  AD().render();msg(r);draw()}

function draw(){let el=document.getElementById('adm');
  if(!el){el=document.createElement('div');el.id='adm';document.body.appendChild(el)}
  el.innerHTML=`<button class="adtog" data-tog>${open?'✕ Đóng':'⚙ Admin'}${A.play?' · đang chạy':A.auto!=='off'?' · tự chọn':''}${A.force!=='none'?' · ép':''}</button>
   ${open?`<div class="adpanel"><nav>${[['chon','Tự chọn'],['chinh','Chỉnh'],['choi','Tự chơi'],['tk','Thống kê'],['kho','Kho'],['arc','Cốt truyện'],['dung','Dựng'],['soi','Soi']].map(([k,l])=>`<button data-tab="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</nav>
   <div class="adbody">${body()}</div><p class="adnote">${esc(note)}</p></div>`:''}`;
  const $=s=>el.querySelector(s),$$=s=>el.querySelectorAll(s);
  $('[data-tog]').onclick=()=>{open=!open;draw()};
  $$('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;draw()});
  $$('[data-set]').forEach(b=>b.onclick=()=>{A[b.dataset.set]=b.dataset.v;saveCfg();draw()});
  const od=$('[data-odds]');if(od)od.onchange=()=>{A.odds=od.checked;saveCfg()};
  const dl=$('[data-delay]');if(dl)dl.onchange=()=>{A.delay=Math.max(0,+dl.value||0);saveCfg()};
  const ap=$('[data-apply]');if(ap)ap.onclick=()=>applyEdit(el);
  $$('[data-tsf]').forEach(b=>b.onclick=()=>{const g=G();const c=g.P(AD().getSel())||g.P(g.S().head);const u=g.ts.force(b.dataset.tsf,c);msg(u?`Đã bắt đầu "${g.ts.N[b.dataset.tsf]}" cho ${g.nameOf(c)}.`:'Không bắt đầu được.');draw()});
  const tf=$('[data-tsfast]');if(tf)tf.onclick=()=>{const g=G();const u=g.ts.U();if(!u)return msg('Chưa có đường nào đang chạy.');u.st=g.ts.stepsOf(u).length-1;u.the=80;u.danh=70;u.tai=60;u.lo=25;u.pending=false;u.next=g.S().t+1;msg('Đã ép sang bước cuối.');draw()};
  const tc=$('[data-tscrown]');if(tc)tc.onclick=()=>{const g=G();const c=g.P(AD().getSel())||g.P(g.S().head);g.ts.crown(c,'thử');if(!AD().modalOpen())AD().nextPopup();msg('Đã gọi đăng cơ.');draw()};
  $$('[data-kf]').forEach(s=>s.onchange=()=>{KF[s.dataset.kf]=s.value;draw()});
  $$('[data-kfsel]').forEach(b=>b.onclick=()=>{KF.sel=b.dataset.kfsel;draw()});
  const kq=$('[data-kfq]');if(kq)kq.oninput=()=>{KF.q=kq.value;const pos=kq.selectionStart;draw();const n=el.querySelector('[data-kfq]');n.focus();n.setSelectionRange(pos,pos)};
  const qq=$('.adq:not([data-kfq])');if(qq)qq.oninput=()=>{q=qq.value;const pos=qq.selectionStart;draw();const n=el.querySelector('.adq');n.focus();n.setSelectionRange(pos,pos)};
  $$('[data-ev]').forEach(b=>b.onclick=()=>callEv(b.dataset.ev));
  $$('[data-why]').forEach(b=>b.onclick=()=>whyEv(b.dataset.why));
  const pl=$('[data-play]');if(pl)pl.onclick=()=>startPlay(+$('[data-years]').value||1);
  const st=$('[data-stop]');if(st)st.onclick=()=>stopPlay('Đã dừng.');
  const sn=$('[data-snap]');if(sn)sn.onclick=snap;
  $$('[data-back]').forEach(b=>b.onclick=()=>restore(+b.dataset.back));
  const ex=$('[data-exp]');if(ex)ex.onclick=exportSave;
  const im=$('[data-imp]');if(im)im.onchange=()=>{if(im.files[0])importSave(im.files[0])};
  $$('[data-norm]').forEach(b=>b.onclick=()=>loadNormal(+b.dataset.norm));
  $$('[data-dz]').forEach(i=>{const k=i.dataset.dz;const h=()=>{DZ[k]=i.value};i.oninput=h;i.onchange=()=>{h();if(i.tagName==='SELECT')draw()}});
  const dq=$('[data-dzq]');if(dq)dq.oninput=()=>{DZ.seatQ=dq.value;const pos=dq.selectionStart;draw();const n=el.querySelector('[data-dzq]');n.focus();n.setSelectionRange(pos,pos)};
  $$('[data-dzdo]').forEach(b=>b.onclick=()=>dzDo(b.dataset.dzdo,el));
  $$('[data-dzseat]').forEach(b=>b.onclick=()=>{const c=selP();if(!c)return msg('Chọn một người trước.');const r=TL().seatForce(c,b.dataset.dzseat);AD().render();msg(r||`Đã đặt ${G().nameOf(c)} vào ${TL().seatName(b.dataset.dzseat)}.`);draw()});
  $$('[data-dzpick]').forEach(b=>b.onclick=()=>{AD().setSel(b.dataset.dzpick);AD().render();draw()});
  const au=$('[data-audit]');if(au)au.onclick=()=>{const r=audit();msg(r.length?`${r.length} lỗi: `+r.slice(0,12).join(' · '):'Không thấy lỗi bất biến.')};
}
/* cập nhật nhãn "đang chạy" và tháng khi tự chơi */
setInterval(()=>{if(A.play&&open&&tab==='choi'){const p=document.querySelector('#adm .adbody p');const S=G()&&G().S();if(p&&S)p.textContent=`Đang chạy… tháng ${S.t} / ${target}`}},500);
/* đổi người đang chọn thì vẽ lại bảng chỉnh */
let lastSel=null;setInterval(()=>{if(!open||tab!=='chinh'||!G())return;const s=AD().getSel();if(s!==lastSel){lastSel=s;const a=document.activeElement;if(!a||!a.closest||!a.closest('#adm'))draw()}},400);
/* gọi được từ console: BN_ADMIN.startPlay(10), BN_ADMIN.stopPlay(), BN_ADMIN.audit() */
Object.assign(A,{startPlay,stopPlay,audit,snap,restore});
document.addEventListener('DOMContentLoaded',draw);
})();
