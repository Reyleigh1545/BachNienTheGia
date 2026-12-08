/* Bách Niên Thế Gia · 7.0.0-d.1.5.84 · GIANG HỒ PHẦN 1 (chủ dự án 3/12, CLAUDE.md mục 10 ý 1 đến 15, 27 đến 29; lời nguyên văn ở y-kien-chu-du-an.md Tin 4).
   - Võ lâm có sẵn một minh chủ là NPC thật (chưởng môn một chính phái, người trong S.fz). Minh chủ mất, quy ẩn hay rời võ lâm thì các chưởng môn chính phái họp bầu
     trong số chưởng môn; người chơi là chưởng môn thì có hộp dự họp (tự tiến cử, tiến cử người khác, cáo bệnh). Võ từ 200 thì tự thách đấu minh chủ đương nhiệm.
   - S.gh.mc: {k:'npc', sect, n} | {k:'pc', id, sect} | {k:'trong'} (đang chờ hộp bầu). S.gh.lord giữ id người chơi làm minh chủ (đọc ở T10, admin).
   - Bậc nghề Hiệp khách chỉ còn là danh xưng (Lãng khách, Hiệp sĩ, Đại hiệp theo võ và tiếng; Võ lâm minh chủ chỉ khi giữ ngôi thật), không có hộp thăng.
   - Chức trong phái: môn sinh, đệ tử, hộ pháp, trưởng lão, chưởng môn. Trưởng lão có thể tranh ngôi chưởng môn khi chưởng môn già (gh_ke_chuong_mon); chưởng môn người chơi
     ngồi thật ở f.chu của thế lực (f.chu.pc = id), không chết theo đời NPC.
   - Tiền: bổng theo chức và sức phái, tiền kiếm theo võ và tiếng (hộ tiêu, dạy võ, bắt cướp có thưởng), chi tiêu theo chỗ ở. Không theo bậc nhà (đơn vị bạc thật).
   - Chỗ ở: có phái thì ở trên núi cùng phái (chức càng cao chỗ càng tốt); không phái thì nhà trọ, ngủ nhờ nhà dân hay ngủ cỏ tùy túi tiền.
   - Nơi ở thật: c.away.p là khu đang ở (núi của phái, hoặc khu đang lang bạt; mỗi tháng 12% sang khu kề trong cùng nước). whereP đọc c.away.p.
   - Chuyện ở quê không tới tay người đang đi giang hồ: chuyển cho người lớn ở nhà, không ai thì bỏ (chan). */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const {R,chance,log,alive,inClan,P,enqueue,nameOf,pick,clamp,age,esc,money}=X;
const S=()=>X.S;const EC=()=>X.EC;const G=()=>X.EC.G;const D=()=>window.D;
const B=v=>Math.round(v*1000); /* bạc ra đồng */
const sects=()=>(S().wr&&S().wr.sects)||[];
const sectBy=id=>sects().find(s=>s.id===id)||null;
const sectOf=c=>c&&c.flags?sectBy(c.flags.ghs):null;
const fzOf=sc=>{const s=S();if(!sc||!s)return null;if(!s.fz&&window.BN_TL)window.BN_TL.ensure();return s.fz?s.fz.l.find(f=>f.sect===sc.id&&!f.chet)||null:null};
const pN=p=>(D().PROV[p]||{}).n||'nơi xa';
const CHUC={chuongmon:'Chưởng môn',truonglao:'Trưởng lão',hophap:'Hộ pháp'};
const isJh=c=>!!c&&c.dead==null&&c.job==='hiep'&&!!c.away&&c.away.type==='jh';
const trongPhai=c=>!!sectOf(c)&&((c.flags.gh||0)>=1);
const chucOf=c=>(c&&c.flags&&c.flags.ghc)||null;
function gh(){const s=S();s.gh=s.gh||{};return s.gh}
/* ---------- minh chủ ---------- */
function chonDau(){const g=gh();
  if(g.lord){const p=P(g.lord);if(p&&p.dead==null&&p.job==='hiep'){g.mc={k:'pc',id:p.id,sect:p.flags.ghs,t:g.t||S().t};return}g.lord=null}
  const L=ungVien().filter(x=>!x.pc);if(!L.length)return;const x=L[0];g.mc={k:'npc',sect:x.s.id,n:x.n,t:S().t}}
function mc(){const g=gh();if(!g.mc&&sects().length)chonDau();return g.mc||null}
const isLord=c=>{const m=mc();return !!(c&&m&&m.k==='pc'&&m.id===c.id)};
const isChuong=c=>chucOf(c)==='chuongmon'&&trongPhai(c);
const cao=c=>isJh(c)&&(isLord(c)||isChuong(c));
function mcInfo(){const m=mc();if(!m||m.k==='trong')return null;const sc=sectBy(m.sect);
  if(m.k==='pc'){const p=P(m.id);return p&&p.dead==null?{n:nameOf(p),sc,pc:p,vo:p.vo,eq:p.eq}:null}
  const f=fzOf(sc);const x=f&&f.chu.n===m.n?f.chu:null;return {n:m.n,sc,f,x,vo:x?x.st.vo:0,eq:x?x.st.eq:0}}
function pcChu(c){return {n:nameOf(c),pc:c.id,g:c.g,age:age(c),bac:0,st:{vo:Math.round(c.vo),tri:Math.round(c.tri),mi:Math.round(c.mi),eq:Math.round(c.eq),suc:Math.round(c.suc)}}}
/* các chưởng môn chính phái còn sống, xếp theo uy (võ, sức phái, EQ) */
function ungVien(){return sects().filter(s=>s.al==='chinh').map(s=>{const f=fzOf(s);if(!f)return null;const pc=f.chu.pc?P(f.chu.pc):null;if(f.chu.pc&&(!pc||pc.dead!=null))return null;
    const vo=pc?pc.vo:f.chu.st.vo,eq=pc?pc.eq:f.chu.st.eq;return {s,f,pc,n:pc?nameOf(pc):f.chu.n,vo,eq,diem:vo*0.6+(s.pow||50)*0.8+eq*0.2}}).filter(Boolean).sort((a,b)=>b.diem-a.diem)}
function ghiSu(t){const g=gh();(g.hist=g.hist||[]).unshift(`Năm ${Math.floor(S().t/12)+1}: ${t}`);if(g.hist.length>8)g.hist.pop()}
function lam(c,cach){const g=gh();const sc=sectOf(c);g.mc={k:'pc',id:c.id,sect:sc?sc.id:null,t:S().t};g.lord=c.id;g.t=S().t;g.bau=null;c.flags.gh=Math.max(3,Math.min(3,c.flags.gh||0));c.lv=3;
  log(`${nameOf(c)} ${cach}, thành Võ lâm minh chủ.`,'gd');ghiSu(`${nameOf(c)}${sc?' ('+sc.n+')':''} thành minh chủ`)}
function npcLam(x,why){const g=gh();g.mc={k:'npc',sect:x.s.id,n:x.n,t:S().t};g.lord=null;g.bau=null;x.s.pow=clamp((x.s.pow||50)+3,5,100);
  log(`Võ lâm: ${why?why+'. ':''}Các chưởng môn chính phái họp ở ${pN(x.s.p)}, bầu ${x.n}, chưởng môn ${x.s.n}, làm Võ lâm minh chủ.`,'hi');ghiSu(`${x.n} (${x.s.n}) thành minh chủ`)}
function bau(why){const g=gh();const L=ungVien();if(!L.length){g.mc=null;return}
  const me=L.find(x=>x.pc&&isJh(x.pc));
  if(me&&!(g.mc&&g.mc.k==='trong')){g.mc={k:'trong',t:S().t,why};g.bau={t:S().t,why};enqueue('ev',me.pc.id,{ev:'gh_bau_minh_chu',data:{why}});log(`Võ lâm: ${why}. Các chưởng môn chính phái hẹn nhau họp bầu minh chủ mới.`,'hi');return}
  L.forEach(x=>x.r=x.diem+R(-15,15));const npc=L.filter(x=>!x.pc).sort((a,b)=>b.r-a.r);if(npc.length)npcLam(npc[0],why);else g.mc=null}
/* ---------- danh xưng ---------- */
function danhXung(c){if((c.flags.gh||0)>3)c.flags.gh=3;c.lv=isLord(c)?3:(c.vo>=150&&(c.fame||0)>=600)?2:(c.vo>=120&&(c.fame||0)>=175)?1:0}
function ten(c){const J=EC().JOBS.hiep;if(isLord(c))return 'Võ lâm minh chủ';const lvN=J.lv[Math.min(c.lv||0,2)].n;const sc=sectOf(c);
  if(sc&&(c.flags.gh||0)>=1){const k=chucOf(c);if(k)return `${CHUC[k]} ${sc.n}`;const vt=`${c.flags.gh>=2?'đệ tử':'môn sinh'} ${sc.n}`;return (c.lv||0)>=1?`${lvN} · ${vt}`:vt[0].toUpperCase()+vt.slice(1)}return lvN}
/* ---------- nơi ở thật ---------- */
function viTri(c){const a=c.away;const sc=sectOf(c);
  if(sc&&(c.flags.gh||0)>=1&&D().PROV[sc.p]){if(a.p!==sc.p){a.p=sc.p;if(c.flags.ghLen!==sc.id){c.flags.ghLen=sc.id;log(`${nameOf(c)} lên núi, ở cùng ${sc.n} tại ${pN(sc.p)}.`)}}return}
  if(!a.p||!D().PROV[a.p])a.p=S().loc&&S().loc.p;
  if(a.p&&chance(0.12)){const nat=D().PROV[a.p].nat;const adj=(D().ADJ[a.p]||[]).map(z=>z[0]).filter(p=>D().PROV[p]&&D().PROV[p].nat===nat);if(adj.length)a.p=pick(adj)}}
/* ---------- chỗ ở và tiền ---------- */
const CHO={minh:['phủ minh chủ trên núi',0],chuongmon:['chính điện và viện riêng của chưởng môn',0],truonglao:['viện riêng trên núi',0],hophap:['tịnh thất riêng trên núi',0],
  detu:['gian nhỏ trong dãy phòng đệ tử',0],monsinh:['phòng chung của môn sinh',0],tro:['thuê phòng nhà trọ',0.9],nho:['xin ngủ nhờ nhà dân',0.15],co:['ngủ cỏ, gốc cây ngoài trời',0]};
const TREN=['minh','chuongmon','truonglao','hophap','detu','monsinh'];
function cho(c){if(!isJh(c))return null;if(isLord(c))return 'minh';const sc=sectOf(c);if(sc&&(c.flags.gh||0)>=1&&c.away.p===sc.p){const k=chucOf(c);return isLord(c)?'minh':k||(c.flags.gh>=2?'detu':'monsinh')}
  const pu=c.purse||0;return pu>=B(3)?'tro':pu>0?'nho':'co'}
/* d.1.5.85: bổng rút từ kho phái (engine-tg.js). Phái túng (kho âm) thì cắt còn 30%. Bổng minh chủ do các chính phái góp quỹ võ lâm */
function bongPhai(c){const sc=sectOf(c);let v=0;if(sc&&(c.flags.gh||0)>=1){const k=chucOf(c);v=k==='chuongmon'?12:k==='truonglao'?6:k==='hophap'?2.5:(c.flags.gh>=2?0.8:0.2);v*=0.5+(sc.pow||50)/100;if((sc.kho||0)<0)v*=0.3}return v}
function bongMC(c){if(!isLord(c))return 0;const ch=sects().filter(x=>x.al==='chinh');const ngheo=ch.filter(x=>(x.kho||0)<0).length;return 20*(1-0.7*ngheo/Math.max(1,ch.length))}
function bong(c){return B(bongPhai(c)+bongMC(c))}
/* bạc mỗi năm phái phải chi cho người nhà mình (bổng trong phái và phần góp quỹ minh chủ) */
function bongNam(sc){let v=0;const ch=sects().filter(x=>x.al==='chinh').length||1;for(const c of alive()){if(c.job!=='hiep')continue;if(sectOf(c)===sc)v+=bongPhai(c)*12;if(sc.al==='chinh'&&isLord(c))v+=bongMC(c)*12/ch}return v}
function kiem(c){if(isLord(c)||isChuong(c))return 0;const bac=Math.max(0.3,(c.vo-70)/25)+(c.fame||0)/250;return B(Math.min(8,bac)*(trongPhai(c)?0.3:1))}
function chiTieu(c){const k=cho(c);if(!k)return 0;let v=CHO[k][1];const t=D().PROV[c.away.p];if(k==='tro'&&t&&['kinh','phu','cang'].includes(t.k))v*=1.5;return B(v+(TREN.includes(k)?0.08:0.12))+Math.round(bong(c)*0.15)} /* áo mũ, lễ lạt, rượu thịt đãi anh em theo chức */
const net=c=>isJh(c)?bong(c)+kiem(c)-chiTieu(c):0;
function tien(c){if(!isJh(c))return;viTri(c);danhXung(c);const k=cho(c);c.flags.gho=k;
  c.purse=(c.purse||0)+bong(c)+Math.round(kiem(c)*(0.7+Math.random()*0.6))-chiTieu(c);
  if(k==='co'){EC().addStat(c,'tam',-1);if(chance(0.08))EC().addStat(c,'suc',-1)}}
/* ---------- chuyện ở quê không tới tay người đi giang hồ ---------- */
const GH_ID=/^(gh|gj|tp_|jh_|hk_|ill_|tinh|td_|np_|tie_|tt_ung|th_|ct_|di_nguyen|di_chuc|kiet_ly|benh_dich|ho_lao|dau_mua|cho_dai|n633_hiep|sm_|gh2_)/;
const CAO_BO=/^(gh_hoi_dinh_ky|gh_bon_phan|jh_het_tien|tp_)/;
const GH_K=/Giang hồ|Võ lâm|Danh hiệu|Thư nhà|Đột phá|Môn phái|Tông phái/;
function chan(c,e,it){if(!isJh(c)||!e)return 'qua';if(cao(c)&&CAO_BO.test(e.id))return 'bo';const j=[].concat(e.job||[]);if(j.includes('hiep')||GH_ID.test(e.id)||GH_K.test(String(e.k||'')))return 'qua';
  const L=alive().filter(q=>inClan(q)&&q.id!==c.id&&q.hh===EC().mainHH()&&!q.away&&age(q)>=18);if(!L.length)return 'bo';
  const q=L.find(z=>EC().isHead(z))||L[0];enqueue('ev',q.id,{ev:it.ev,data:Object.assign({},it.data||{})});return 'chuyen'}
/* ---------- mỗi năm ---------- */
function nam(){const s=S();if(!s||!s.wr||!sects().length)return;if(window.BN_TL)window.BN_TL.ensure();const g=gh();
  sects().forEach(sc=>{const f=fzOf(sc);
    if(f){if(f.chu.pc){const p=P(f.chu.pc);if(!p||p.dead!=null||p.job!=='hiep'||!p.away||p.flags.ghs!==sc.id||p.flags.ghc!=='chuongmon'){const k=f.duoi.slice().sort((a,b)=>b.st.vo+b.st.tri-a.st.vo-a.st.tri)[0];
          if(k){f.duoi=f.duoi.filter(x=>x!==k);k.bac=0;f.chu=k;log(`${sc.n}: ${k.n} lên làm chưởng môn.`)}}else Object.assign(f.chu,pcChu(p))}
      sc.boss=f.chu.n;sc.age=f.chu.age}
    /* d.1.5.85: số đệ tử, kho, sức phái tính ở engine-tg.js (thu phí bảo hộ, sản nghiệp, nuôi đệ tử) */});
  const m=mc();
  if(m&&m.k==='npc'){const i=mcInfo();if(!i||!i.x)bau(`Minh chủ ${m.n} qua đời`);else if(i.x.age>=72&&chance(0.15))bau(`Minh chủ ${m.n} tuổi cao, quy ẩn`)}
  else if(m&&m.k==='pc'){const p=P(m.id);if(!p||p.dead!=null)bau('Minh chủ qua đời');else if(p.job!=='hiep'||!p.away)bau(`Minh chủ ${nameOf(p)} rời võ lâm`)}
  else if(m&&m.k==='trong'&&s.t-m.t>=8){g.mc=null;const L=ungVien().filter(x=>!x.pc);if(L.length)npcLam(L[0],m.why)}
  else if(!m)chonDau();
  alive().forEach(c=>{if(!inClan(c)||!isJh(c))return;
    {const i=mcInfo();const s0=sectOf(c);if(c.vo>=200&&!isLord(c)&&!(s0&&s0.al==='ta'&&(c.flags.gh||0)>=1)&&i&&!i.pc&&i.x&&s.t-(c.flags.thachMC||-999)>=60){c.flags.thachMC=s.t;enqueue('ev',c.id,{ev:'gh_thach_minh_chu',data:{}})}}
    /* thăng chức trong phái theo tài và tiếng, cách ít nhất 4 năm (hộp có sẵn: gh_phong_chuc, gh_len_truong_lao) */
    if(trongPhai(c)&&s.t-(c.flags.ghPT||-999)>=48){const k=chucOf(c);if(!k&&(c.flags.gh||0)>=2&&c.vo>=120&&(c.fame||0)>=175){c.flags.ghPT=s.t;enqueue('ev',c.id,{ev:'gh_phong_chuc',data:{}})}else if(k==='hophap'&&(c.flags.gh||0)>=3&&c.vo>=150&&(c.fame||0)>=600){c.flags.ghPT=s.t;enqueue('ev',c.id,{ev:'gh_len_truong_lao',data:{}})}}
    const sc=sectOf(c),f=fzOf(sc);if(sc&&f&&chucOf(c)==='truonglao'&&!f.chu.pc&&(f.chu.age>=66||chance(0.06))&&s.t-(c.flags.keCM||-999)>=36){c.flags.keCM=s.t;enqueue('ev',c.id,{ev:'gh_ke_chuong_mon',data:{}})}})}
/* ---------- thẻ ở hồ sơ ---------- */
const voTxt=v=>v>=180?'võ công thâm sâu khó lường':v>=150?'võ công cao cường':v>=120?'võ công vững vàng':'võ công thường';
function card(c){const sc=sectOf(c),f=fzOf(sc),k=cho(c),i=mcInfo();const W0=S().wr&&S().wr.gwar;const bk=c.flags.bk||{};const bks=[bk.kiem&&'kiếm phổ',bk.noi&&'nội công',bk.khinh&&'khinh công'].filter(Boolean);
  let h=`<div class="kvline">Danh xưng <b>${esc(ten(c))}</b>${bks.length?' · bí kíp: '+bks.join(', '):''}</div>`;
  if(sc&&(c.flags.gh||0)>=1)h+=`<div class="kvline">${esc(sc.n)} ở ${esc(pN(sc.p))} · sức ${sc.pow||50} · ${sc.ds||0} đệ tử${f&&!f.chu.pc?` · chưởng môn ${esc(f.chu.n)}`:''}${(chucOf(c)==='truonglao'||isChuong(c))?` · ngân khố ${money(sc.kho||0,1)}`:''}${W0&&(W0.a===sc.id||W0.b===sc.id)?' · <span class="down">đang giao tranh</span>':''}</div>`;
  if(sc&&(c.flags.gh||0)>=1&&window.BN_WPHAI)try{h+=`<div class="kvline muted">${window.BN_WPHAI.html(sc,esc)}</div>`}catch(e){} /* d.1.5.99: đệ tử là người thật */
  else h+=`<div class="kvline">Chưa vào môn phái nào</div>`;
  if(k)h+=`<div class="kvline">Đang ở ${esc(pN(c.away.p))}: ${CHO[k][0]}</div>`;
  if(isJh(c))h+=`<div class="kvline">Mỗi tháng: bổng ${money(bong(c),1)} · kiếm được khoảng ${money(kiem(c),1)} · chi ${money(chiTieu(c),1)}</div>`;
  h+=`<div class="kvline">Tiếng tăm <b class="num">${Math.round(c.fame||0)}</b> · võ lực <b class="num">${Math.round(c.vo)}</b></div>`;
  h+=i?`<div class="kvline muted">Võ lâm minh chủ: ${i.pc?esc(i.n):esc(i.n)+(i.sc?', chưởng môn '+esc(i.sc.n):'')}</div>`:`<div class="kvline muted">Võ lâm đang khuyết minh chủ</div>`;
  if(G().gh.nut)h+=G().gh.nut(c); /* d.1.5.87: công phái, Tàng kinh các, khai tông lập phái (engine-gh2.js) */
  if(!isLord(c)){const n=c.lv>=2?null:c.lv===1?'Đại hiệp: võ lực 150, danh vọng 600':'Hiệp sĩ: võ lực 120, danh vọng 175';if(n)h+=`<div class="kvline muted">Được gọi là ${n}</div>`}
  return h}
const API={bongNam,tien,net,ten,card,chan,cao,isLord,isChuong,isJh,mc,mcInfo,bau,lam,npcLam,ungVien,sectOf,sectBy,fzOf,pcChu,cho,bong,kiem,chiTieu,nam,chonDau,danhXung,viTri,CHO,B,voTxt,pN,CHUC};
G().gh=API;X.yearly.push(nam);X.fn.ghNam=nam;
});
