/* Bách Niên Thế Gia · 7.0.0-d.1.5.87 · GIANG HỒ PHẦN 2 (chủ dự án 3/12, CLAUDE.md mục 10 ý 6, 7, 8, 11, 12, 13, 14, 29; 4/12 Tin 13 "làm nốt").
   - Công phái (c.flags.ghCP): đổi bằng nhiệm vụ phái; tiêu ở Tàng kinh các học võ học của phái (ba tầng).
   - Nhiệm vụ phái rõ ràng (gh_nv): việc gì, ở đâu, thưởng bao nhiêu bạc (rút từ kho phái thật) và bao nhiêu công phái; hậu quả vào thế giới thật
     (ổ cướp thật yếu đi, trật tự khu, độ thịnh, kho phái, sức phái đối địch).
   - Khai tông lập phái: võ 150, danh vọng 1.000, đủ 1 vàng (1.000 bạc); chọn khu, tên, chính hay trung lập; phái mới vào sổ môn phái và sổ thế lực,
     sống bằng kinh tế thật của engine-tg.js. Trang "Môn phái của mình": xây sơn môn (5 cấp, trần đệ tử), chiêu mộ, truyền võ, lập phân đà ở khu kề,
     rút hay góp bạc kho phái.
   - Minh chủ mở đường Khởi nghĩa (mưu đại sự): chính phái góp thế lực, danh nghĩa, tài lực mỗi tháng; thắng cuối thêm chút.
   - T10 Võ lâm chí tôn: chặng 3 là minh chủ VÀ có phái tự lập sức từ 60, giữ 10 năm.
   - Nhân duyên giang hồ (ghd_*): gặp người có duyên, đồng hành, thành thân giữa giang hồ; người kia theo cùng hành tẩu.
   - Chuyện chỗ ở (ghc_*): nhà trọ, ngủ nhờ nhà dân, ngủ ngoài trời. */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const {R,chance,log,alive,inClan,P,enqueue,nameOf,pick,clamp,age,esc,money}=X;
const S=()=>X.S;const G=()=>X.EC.G;const D=()=>window.D;const H=()=>G().gh;
const B=v=>Math.round(v*1000);const cl=(v,a,b)=>Math.max(a,Math.min(b,v));const pN=p=>(D().PROV[p]||{}).n||'nơi xa';
const sects=()=>(S().wr&&S().wr.sects)||[];
const KX=p=>S().kt&&S().kt.k?S().kt.k[p]:null;
const ke=p=>((D().ADJ&&D().ADJ[p])||[]).map(z=>z[0]).filter(q=>D().PROV[q]);
/* ---------- công phái ---------- */
const cp=c=>(c.flags&&c.flags.ghCP)||0;
function cpAdd(c,v){c.flags.ghCP=Math.max(0,cp(c)+v);return v}
/* ---------- Tàng kinh các ---------- */
const TANG=[{k:1,n:'Nhập môn',vo:3,cp:20,gh:1,d:'võ học căn bản của phái'},{k:2,n:'Trung thừa',vo:6,cp:60,gh:2,d:'võ học trung thừa, kèm một bí kíp',bk:1},{k:3,n:'Trấn phái tuyệt học',vo:10,cp:150,gh:3,d:'tuyệt học trấn phái, chỉ hộ pháp trở lên',chuc:1}];
const tenVH=(sc,t)=>{const st=String(sc.st||'quyền cước').split(/[,;]/)[0].trim();return t.k===3?`${t.n} của ${sc.n}`:`${st[0].toUpperCase()+st.slice(1)} ${t.n.toLowerCase()} của ${sc.n}`};
function tkcOk(c,t){const sc=H().sectOf(c);if(!sc||(c.flags.gh||0)<t.gh)return 'chưa đủ bậc trong phái';if(t.chuc&&!['hophap','truonglao','chuongmon'].includes(c.flags.ghc))return 'chỉ hộ pháp trở lên';
  const da=(c.flags.tkc||{})[sc.id+':'+t.k];if(da)return 'đã học';if(cp(c)<t.cp)return `thiếu công phái (có ${cp(c)})`;if(S().t-(c.flags.tkcT||-999)<12)return 'vừa học xong một môn, phải luyện cho thuần';return ''}
function tkcPopup(c){const sc=H().sectOf(c);if(!sc)return;
  X.openModal(`<span class="eyebrow">Tàng kinh các · ${esc(sc.n)}</span><h2>${esc(c.given)} xin học võ học của phái</h2><p>Công phái hiện có: <b>${cp(c)}</b>. Mỗi môn đổi bằng công phái; học xong phải luyện một năm mới học tiếp được.</p><div class="choices">${TANG.map((t,i)=>{const w=tkcOk(c,t);return `<button class="btn" data-tk="${i}" ${w?'disabled':''}><strong>${esc(tenVH(sc,t))} · ${t.cp} công phái</strong><small>${esc(t.d)}, võ lực +${t.vo}${w?' · '+esc(w):''}</small></button>`}).join('')}<button class="btn ghost" data-tx>Thôi</button></div>`);
  X.M.querySelector('[data-tx]').onclick=X.closeModal;
  X.M.querySelectorAll('[data-tk]').forEach(b=>b.onclick=()=>{const t=TANG[+b.dataset.tk];if(tkcOk(c,t))return;cpAdd(c,-t.cp);c.flags.tkc=Object.assign(c.flags.tkc||{},{[sc.id+':'+t.k]:1});c.flags.tkcT=S().t;X.EC.addStat(c,'vo',t.vo);
    let them='';if(t.bk){const miss=['kiem','noi','khinh'].filter(k=>!(c.flags.bk&&c.flags.bk[k]));if(miss.length){const k=pick(miss);c.flags.bk=Object.assign(c.flags.bk||{},{[k]:1});them=` Kèm theo ${({kiem:'kiếm phổ',noi:'tâm pháp nội công',khinh:'khinh công'})[k]}.`}}
    if(t.k===3)c.flags.tuyetHoc=sc.id;log(`${nameOf(c)} học ${tenVH(sc,t)} ở Tàng kinh các ${sc.n}.`,'gd');
    X.infoPopup(c,'Tàng kinh các','Học được võ học mới',`${esc(c.given)} nhận ${esc(tenVH(sc,t))}.${them}<span class="fx"><span class="up">Võ lực +${t.vo}</span><span class="down">Công phái −${t.cp}</span></span>`)})}
/* ---------- nhiệm vụ phái ---------- */
function nvTao(c){const sc=H().sectOf(c);if(!sc)return null;const T=window.BN_TL;const vung=[sc.p].concat(ke(sc.p));
  const cuop=T?T.song().filter(f=>T.LOAI[f.loai]&&T.LOAI[f.loai].nh==='cuop'&&vung.includes(f.p)&&f.pow>=10):[];
  const thu=sects().filter(x=>x.id!==sc.id&&x.al!==sc.al&&(x.al==='ta'||sc.al==='ta')&&vung.includes(x.p));
  const L=[];if(sc.al!=='ta'&&cuop.length){const f=cuop.sort((a,b)=>b.pow-a.pow)[0];L.push({k:'phi',f:f.id,p:f.p,nguy:f.pow,bac:Math.round(10+f.pow/4),cp:Math.round(18+f.pow/4)})}
  if(sc.al!=='ta'){const q=pick(ke(sc.p).filter(z=>KX(z)))||sc.p;const ng=T?Math.round(T.nguyHiem([sc.p,q]).them*250+20):30;L.push({k:'tieu',p:q,nguy:cl(ng,15,85),bac:8,cp:12})}
  if(sc.al==='ta'){L.push({k:'ep',p:sc.p,nguy:25,bac:10,cp:14});if(cuop.length)L.push({k:'ket',f:cuop[0].id,p:cuop[0].p,nguy:cuop[0].pow*0.6,bac:12,cp:16})}
  if(thu.length){const x=pick(thu);L.push({k:'tham',sc2:x.id,p:x.p,nguy:cl((x.pow||50),20,90),bac:6,cp:20})}
  if(!L.length)return null;const n=pick(L);
  /* thưởng rút từ kho phái thật: phái túng thì thưởng còn một nửa */
  if((sc.kho||0)<B(n.bac*3))n.bac=Math.max(2,Math.round(n.bac/2));return n}
const nguyTxt=v=>v>=70?'rất hiểm':v>=45?'khá hiểm':v>=25?'có chút nguy hiểm':'không mấy nguy hiểm';
/* ---------- khai tông lập phái ---------- */
const VANG=B(1000);
const coTien=c=>(c.purse||0)+Math.max(0,S().money||0);
function traTien(c,v){const a=Math.min(v,Math.max(0,c.purse||0));c.purse=(c.purse||0)-a;S().money-=(v-a)}
function lapWhy(c){if(!H().isJh(c))return 'phải đang hành tẩu giang hồ';if(c.flags.lapPhai)return 'đã lập phái';if(c.vo<150)return 'võ lực chưa tới 150';if((c.fame||0)<1000)return 'danh vọng chưa tới 1.000';if(coTien(c)<VANG)return 'chưa đủ 1 vàng';
  if(H().isChuong(c))return 'đang là chưởng môn một phái';if(H().isLord(c)&&H().sectOf(c))return '';return ''}
const TIEN=['Thanh Vân','Huyền Thiên','Bích Lạc','Tử Tiêu','Ngọc Hư','Kim Đỉnh','Thiết Chưởng','Hàn Sơn','Vân Mộng','Lạc Anh','Phi Hồng','Vô Ảnh','Thiên Cương','Bạch Vân','Tĩnh Thủy'];
const HAU=['môn','phái','cốc','trang','sơn trang'];
const STY=['kiếm pháp','chưởng pháp','đao pháp','quyền cước','thương pháp','côn pháp','khinh công'];
function lapPopup(c){const w=lapWhy(c);if(w)return X.infoPopup(c,'Khai tông lập phái','Chưa thể lập phái',`${esc(c.given)} ${esc(w)}.`);
  const p0=c.away.p;const nat=D().PROV[p0].nat;const L=[p0].concat(ke(p0).filter(q=>D().PROV[q].nat===nat)).filter(q=>KX(q)).slice(0,4);
  const dung=new Set(sects().map(x=>x.n));const ten=[];for(let i=0;i<20&&ten.length<3;i++){const t=pick(TIEN)+' '+pick(HAU);if(!dung.has(t)&&!ten.includes(t))ten.push(t)}
  const st=pick(STY);const tk=w=>{const x=KX(w);const d=sects().filter(z=>z.p===w);return `${esc(pN(w))}: ${x?(x.dan>=1e6?'dân rất đông':x.dan>=4e5?'dân đông':'dân thưa')+', '+(x.thinh>=65?'giàu có':x.thinh>=40?'đủ ăn':'nghèo')+', '+(x.trat>=60?'yên ổn':'nhiều trộm cướp'):''}${d.length?', đã có '+d.map(z=>esc(z.n)).join(', '):', chưa có phái nào'}`};
  let st0={p:L[0],n:ten[0],al:'chinh'};
  const ve=()=>{X.openModal(`<span class="eyebrow">Khai tông lập phái</span><h2>${esc(c.given)} mở sơn môn riêng</h2><p>Tốn 1 vàng (lấy túi riêng trước, thiếu thì công quỹ). Phái mới bắt đầu với vài chục người theo, sức yếu; sống bằng phí bảo hộ các làng quanh núi và sản nghiệp, nuôi đệ tử bằng kho phái. Khu nhiều phái thì phí bảo hộ phải chia.</p>
    <p>${L.map(tk).join('<br>')}</p><div class="choices">
    ${L.map(q=>`<button class="btn ${st0.p===q?'primary':''}" data-lp="${q}"><strong>Lập ở ${esc(pN(q))}</strong></button>`).join('')}
    ${ten.map(t=>`<button class="btn ${st0.n===t?'primary':''}" data-ln="${esc(t)}"><strong>Tên: ${esc(t)}</strong></button>`).join('')}
    <button class="btn ${st0.al==='chinh'?'primary':''}" data-la="chinh"><strong>Theo chính đạo</strong></button><button class="btn ${st0.al==='trung'?'primary':''}" data-la="trung"><strong>Trung lập, không vào võ lâm</strong></button>
    <button class="btn primary" data-lok><strong>Khai sơn: ${esc(st0.n)} ở ${esc(pN(st0.p))} · 1 vàng</strong></button><button class="btn ghost" data-lx>Thôi</button></div>`);
    X.M.querySelector('[data-lx]').onclick=X.closeModal;
    X.M.querySelectorAll('[data-lp]').forEach(b=>b.onclick=()=>{st0.p=b.dataset.lp;ve()});X.M.querySelectorAll('[data-ln]').forEach(b=>b.onclick=()=>{st0.n=b.dataset.ln;ve()});X.M.querySelectorAll('[data-la]').forEach(b=>b.onclick=()=>{st0.al=b.dataset.la;ve()});
    X.M.querySelector('[data-lok]').onclick=()=>{if(lapWhy(c))return;lap(c,st0.p,st0.n,st0.al,st);X.closeModal()}};ve()}
function lap(c,p,n,al,st){traTien(c,VANG);const s=S();const cu=H().sectOf(c);
  if(cu&&(c.flags.gh||0)>=1){cu.rel=cl((cu.rel||0)-12,-100,100);log(`${nameOf(c)} rời ${cu.n} để tự lập môn hộ.`)}
  const id='pcs'+s.t+'_'+R(10,99);const sc={id,n,al,p,boss:nameOf(c),age:age(c),pow:18,ds:15,kho:0,st,son:1,dsMax:60,lap:c.id,pd:[],rel:50};s.wr.sects.push(sc);
  const T=window.BN_TL;if(T){T.ensure();const f=T.lap(al,n,p,18,nameOf(c),age(c));f.sect=id;f.chu=H().pcChu(c);f.rel=60;s.fz.l.push(f)}
  c.flags.ghs=id;c.flags.gh=3;c.flags.ghc='chuongmon';c.flags.lapPhai=id;c.away.p=p;c.flags.ghLen=id;
  log(`${nameOf(c)} khai tông lập phái: ${n} ở ${pN(p)}, theo ${al==='chinh'?'chính đạo':'đường trung lập'}.`,'gd');(s.gh=s.gh||{}).hist=(s.gh.hist||[]);s.gh.hist.unshift(`Năm ${Math.floor(s.t/12)+1}: ${nameOf(c)} lập ${n}`);
  enqueue('ev',c.id,{ev:'lp_khai_son',data:{}})}
const phaiMinh=c=>c&&c.flags&&c.flags.lapPhai?sects().find(x=>x.id===c.flags.lapPhai)||null:null;
const SON=[0,60,150,400,900,2000],SONG=[0,0,300,800,2000,5000],SONN=['','mấy gian nhà tranh trên sườn núi','sơn môn gạch đá, có luyện võ trường','điện thờ tổ sư, tàng kinh các, dãy phòng đệ tử','sơn môn bề thế, có dược đường và binh khí khố','danh sơn đại phái, cung điện liền dãy'];
function phaiPopup(c){const sc=phaiMinh(c);if(!sc)return;const x=KX(sc.p);const f=H().fzOf(sc);const kho=sc.kho||0;
  const nut=[];const add=(k,l,ok)=>nut.push(`<button class="btn" data-pm="${k}" ${ok?'':'disabled'}><strong>${l}</strong></button>`);
  const gia=SONG[(sc.son||1)+1];if(gia)add('xay',`Xây sơn môn lên cấp ${(sc.son||1)+1} · ${gia} bạc`,kho+coTien(c)>=B(gia));
  add('mo',`Chiêu mộ đệ tử ở ${esc(pN(sc.p))} · 100 bạc`,(sc.ds||0)<(sc.dsMax||60)&&kho+coTien(c)>=B(100));
  add('day',`Chưởng môn truyền võ cho đệ tử`,S().t-(sc.dayT||-99)>=12&&!!H().isJh(c));
  const kd=ke(sc.p).filter(q=>KX(q)&&!(sc.pd||[]).includes(q)&&D().PROV[q].nat===D().PROV[sc.p].nat);
  if(kd.length&&(sc.pd||[]).length<3)add('pd',`Lập phân đà ở ${esc(pN(kd[0]))} · 600 bạc`,(sc.pow||0)>=50&&kho+coTien(c)>=B(600));
  add('rut','Lấy 100 bạc từ kho phái vào túi riêng',kho>=B(200));add('gop','Góp 100 bạc từ túi riêng vào kho phái',(c.purse||0)>=B(100));
  X.openModal(`<span class="eyebrow">Môn phái của mình</span><h2>${esc(sc.n)}</h2>
   <p>Ở ${esc(pN(sc.p))}${(sc.pd||[]).length?', phân đà ở '+sc.pd.map(q=>esc(pN(q))).join(', '):''} · ${sc.al==='chinh'?'chính đạo':'trung lập'} · sơn môn cấp ${sc.son||1}: ${SONN[sc.son||1]}.</p>
   <p>Đệ tử <b>${sc.ds||0}</b> (sơn môn chứa tối đa ${sc.dsMax||60}) · sức <b>${sc.pow||0}</b> · kho phái <b>${money(kho,1)}</b> · năm rồi thu ${sc.thu||0} bạc, chi ${sc.chi||0} bạc.</p>
   ${window.BN_WPHAI?`<p>${window.BN_WPHAI.html(sc,esc)}</p>`:''}
   ${f?`<p>Người theo từ đầu: ${f.duoi.map(z=>esc(z.n)+' ('+H().voTxt(z.st.vo)+')').join('; ')||'chưa có'}.</p>`:''}
   <p class="muted">Kho đủ thì phái tự thu thêm đệ tử từ dân quanh núi; kho âm thì đệ tử bỏ đi. Sức từ 60 thì thu phí bảo hộ cả khu kề.</p>
   <div class="choices">${nut.join('')}<button class="btn ghost" data-px>Đóng</button></div>`);
  X.M.querySelector('[data-px]').onclick=X.closeModal;
  const chi=v=>{const a=Math.min(v,Math.max(0,sc.kho||0));sc.kho=(sc.kho||0)-a;if(v>a)traTien(c,v-a)};
  X.M.querySelectorAll('[data-pm]').forEach(b=>b.onclick=()=>{const k=b.dataset.pm;
    if(k==='xay'){chi(B(gia));sc.son=(sc.son||1)+1;sc.dsMax=SON[sc.son];sc.pow=cl((sc.pow||0)+3,0,100);log(`${sc.n} xây sơn môn lên cấp ${sc.son}: ${SONN[sc.son]}.`,'gd')}
    if(k==='mo'){chi(B(100));const v=Math.min(20,(sc.dsMax||60)-(sc.ds||0),x?Math.round(x.dan*0.0002):20);sc.ds=(sc.ds||0)+Math.max(0,v);log(`${sc.n} chiêu mộ thêm ${v} đệ tử.`)}
    if(k==='day'){sc.dayT=S().t;const v=Math.round(cl(2+(c.vo-120)/20,1,6));sc.pow=cl((sc.pow||0)+v,0,100);X.EC.addStat(c,'tam',-3);log(`${nameOf(c)} đích thân truyền võ cho đệ tử ${sc.n}, sức phái +${v}.`)}
    if(k==='pd'){chi(B(600));sc.pd=(sc.pd||[]).concat([kd[0]]);log(`${sc.n} lập phân đà ở ${pN(kd[0])}.`,'gd')}
    if(k==='rut'){sc.kho-=B(100);c.purse=(c.purse||0)+B(100)}
    if(k==='gop'){c.purse-=B(100);sc.kho=(sc.kho||0)+B(100)}
    phaiPopup(c)})}
/* ---------- nút ở hồ sơ ---------- */
function nut(c){if(!H().isJh(c))return '';let h='';const sc=H().sectOf(c);
  if(sc&&(c.flags.gh||0)>=1)h+=`<div class="kvline">Công phái <b class="num">${cp(c)}</b></div><div class="acts"><button class="btn small" data-do="tkc">Tàng kinh các</button>`;else h+='<div class="acts">';
  if(phaiMinh(c))h+='<button class="btn small" data-do="phaiminh">Môn phái của mình</button>';
  else if(!lapWhy(c))h+='<button class="btn small" data-do="lapphai">Khai tông lập phái</button>';
  else if(c.vo>=130)h+=`<span class="kvline muted">Khai tông lập phái: võ lực 150, danh vọng 1.000, 1 vàng</span>`;
  return h+'</div>'}
function bam(c,k){if(k==='tkc')return tkcPopup(c);if(k==='lapphai')return lapPopup(c);if(k==='phaiminh')return phaiPopup(c)}
/* ---------- võ lâm góp sức cho minh chủ mưu đại sự ---------- */
function voLam(){const ch=sects().filter(x=>x.al==='chinh');return {ds:ch.reduce((a,x)=>a+(x.ds||0),0),pow:ch.reduce((a,x)=>a+(x.pow||0),0)/Math.max(1,ch.length),n:ch.length}}
/* ---------- mỗi năm ---------- */
function nam(){const s=S();if(!s||!s.wr||!sects().length||!H())return;
  if(!s._tpOff&&X.EVMAP&&X.EVMAP.tp_nhiem_vu){X.EVMAP.tp_nhiem_vu.c=()=>false;s._tpOff=1} /* thay bằng gh_nv có việc thật */
  alive().forEach(c=>{if(!inClan(c)||!H().isJh(c))return;const sc=H().sectOf(c);
    if(sc&&(c.flags.gh||0)>=1){if((c.flags.gh||0)>=2)cpAdd(c,2);
      if(!H().cao(c)&&s.t-(c.flags.nvT||-999)>=10&&chance(0.6)){const n=nvTao(c);if(n){c.flags.nvT=s.t;enqueue('ev',c.id,{ev:'gh_nv',data:n})}}}
    /* nhân duyên: người chưa vợ chồng đang hành tẩu */
    const sp=c.spouse?P(c.spouse):null;const coDoi=sp&&sp.dead==null;
    if(!coDoi&&!c.flags.ghDuyen&&age(c)>=18&&age(c)<=40&&s.t-(c.flags.duyenT||-999)>=72&&chance(0.14)){c.flags.duyenT=s.t;enqueue('ev',c.id,{ev:'ghd_gap',data:{}})}
    /* phái tự lập: phái lâu đời thử thách, người tài xin bái sư */
    const pm=phaiMinh(c);if(pm&&H().isJh(c)){const gan=sects().filter(z=>z.id!==pm.id&&(z.p===pm.p||ke(pm.p).includes(z.p))&&(z.pow||0)>(pm.pow||0));
      if(gan.length&&(pm.pow||0)<60&&s.t-(pm.ttT||-999)>=36&&chance(0.35)){pm.ttT=s.t;enqueue('ev',c.id,{ev:'lp_thu_thach',data:{sc2:gan[0].id}})}
      else if((pm.son||1)>=2&&s.t-(pm.ntT||-999)>=48&&chance(0.3)){pm.ntT=s.t;enqueue('ev',c.id,{ev:'lp_nhan_tai',data:{}})}}})}
const API2={cp,cpAdd,tkcPopup,nvTao,nguyTxt,lapWhy,lapPopup,phaiMinh,phaiPopup,nut,bam,voLam,VANG,SONN};
X.yearly.push(nam);X.fn.gh2Nam=nam;
/* gắn vào G.gh khi G có (engine nạp sau) */
const gan=()=>{if(G()&&G().gh){Object.assign(G().gh,API2);return true}return false};if(!gan())setTimeout(gan,0);
});
