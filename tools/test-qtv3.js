// TEST d.1.5.98 (Tin 41): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-qtv3.js
// 1. 12 việc ghế Thái y, 12 việc ghế võ: đặt ngự y vào ghế 'y', quan võ vào ghế 'vo', đếm việc hợp, mở và bấm từng lựa chọn.
// 2. Kỳ năm (qtNam) hẹn việc ghế cho ngự y và quan võ có ghế.
// 3. Thế gia tranh suất đề bạt (deBat). 4. Chủ tướng NPC chịu kết quả trận. 5. Toán cướp bị chặn thì ổ cướp yếu đi.
// 6. ghc_con_sinh, ghc_con_lon. 7. Đại hội anh hùng có phần thưởng theo phái.
(async()=>{const G=BNTG,ad=G._adm,out=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();const loi=[];
const errs=[];window.addEventListener('error',e=>errs.push(e.message));const ce=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));ce(...a)};
const txt=()=>{const M=document.querySelector('#modal');return M?(M.textContent||'').replace(/\s+/g,' ').trim():''};
const btns=()=>{const M=document.querySelector('#modal');return M?[...M.querySelectorAll('.choices button:not(:disabled), .choices .btn:not(:disabled)')]:[]};
const h=S().people.find(p=>p.id===S().head);Object.assign(h,{tri:85,eq:75,mi:60,vo:80,suc:90,liem:60,purse:999999});h.born=S().t-38*12;h.flags=h.flags||{};
const EV=ad.EVENTS();const all=ad.tool.seats();
async function bamHet(id,c,data){let mo=0;for(let i=0;i<4;i++){S().queue=[];G.enqueue('ev',c.id,{ev:id,data:Object.assign({},data||{})});ad.nextPopup();await sl(10);const t=txt();if(!t){if(i===0)loi.push(id+' không hiện hộp');break}
  if(i===0){mo=1;if(/undefined|NaN|\[object/.test(t))loi.push(id+' lời lỗi: '+t.slice(0,120))}const b=btns();if(!b[i])break;const l=b[i].textContent.trim();b[i].click();await sl(10);const k=txt();
  if(/undefined|NaN|\[object/.test(k))loi.push(id+' kết quả lỗi: '+k.slice(-150));if(i===0&&/[37]$/.test(id))out.push('   mẫu '+id+': '+t.slice(0,160)+' || '+l.slice(0,40)+' → '+k.slice(-140));ad.closeModal();await sl(3)}return mo}
// 1
for(const [tg,job] of [['y','nguy'],['vo','quan_ngu']]){const ids=EV.filter(e=>new RegExp('^qtv_'+tg+'[0-9]*$').test(e.id)).map(e=>e.id);out.push(`Loại ${tg}: ${ids.length} việc`);if(ids.length!==12)loi.push(tg+' có '+ids.length);
  const sk=all.find(x=>{const T=G.seatTm(x.k);const W=G.seatWh(x.k);return T&&T.tag===tg&&(tg!=='vo'||(W&&W.local))});if(!sk){loi.push('không có ghế '+tg);continue}
  h.job=job;h.lv=tg==='vo'?4:3;ad.tool.seatForce(h,sk.k);h.job=job;const hop=ids.filter(id=>{const e=EV.find(x=>x.id===id);try{return (!e.c||e.c(h,{}))}catch(er){loi.push(id+' c lỗi '+er.message);return false}});
  out.push(`  ${ad.tool.seatName(h.seat)} (${h.job}): hợp ${hop.length}`);if(hop.length<12)loi.push(tg+' chỉ hợp '+hop.length);let mo=0;for(const id of hop)mo+=await bamHet(id,h);out.push(`  mở ${mo} việc`);
  // 2
  S().sched=(S().sched||[]).filter(z=>!/^qtv_/.test(JSON.stringify(z)));let hen=0;for(let i=0;i<20;i++){h.flags.qtvL=[];G._adm.tool&&0;try{BN_WQ.X.fn.qtNam()}catch(e){loi.push('qtNam lỗi '+e.message)}}
  hen=(JSON.stringify(S().sched||[]).match(new RegExp('qtv_'+tg,'g'))||[]).length;out.push(`  qtNam 20 lần hẹn ${hen} việc ${tg}`);if(!hen)loi.push('qtNam không hẹn việc '+tg)}
h.job='quan';
// 3
{const X=BN_WQ.X;const st0=all.find(x=>{const T=G.seatTm(x.k);return T&&!T.mil&&T.tag==='dan'&&(T.r||0)===2});out.push('3. thế gia đề bạt: '+(st0?'có ghế mẫu':'không ghế'));
  const HD=X.EC.HOUSE_DEF||[];out.push('   số danh gia '+HD.length+'; rivalNote '+typeof X.EC.rivalNote+', seatCands '+typeof X.EC.seatCands);if(typeof X.EC.rivalNote!=='function')loi.push('thiếu rivalNote trong EC');
  /* đặt người vào ghế bậc thấp, gọi deBat nhiều lần; mỗi lần xóa ứng viên ghế đích để bốc lại; đếm số lần thế gia giành ghế */
  let gianh=0,len=0,khac=0;const hs=S().w&&S().w.houses||{};for(const id in hs)hs[id].rel=0;
  for(let i=0;i<40;i++){h.job='quan';ad.tool.seatForce(h,st0.k);h.job='quan';for(const x of all){const st=X.EC.offState(x.k);if(st&&st.vac)delete st.cd}
    /* ghế bậc trên trong cùng tỉnh: làm trống hết để deBat chọn ghế trống (thế gia chỉ tranh ghế trống) */
    if(i===0){S().queue=[];G.kc.deBat(h,null);const q=(S().queue||[]).find(z=>z.ev==='qt_debat');S().queue=[];if(q){const st=X.EC.offState(q.data.key);if(!st.holder){st.vac=true;delete st.np;delete st.cd;delete st.n}out.push('   ghế đích '+q.data.key+' làm trống')}}
    const n0=S().log.length;const k0=h.seat;try{G.kc.deBat(h,null)}catch(er){loi.push('deBat '+er.message);break}const m=S().log.slice(0,S().log.length-n0).map(z=>z.m||z.t||JSON.stringify(z)).join(' ');
    if(/người của/.test(m))gianh++;else if(h.seat!==k0)len++;else khac++}
  out.push(`   deBat 40 lần: thế gia giành ${gianh}, lên ghế ${len}, khác (gạt, chờ, hộp) ${khac}`);if(!gianh)loi.push('thế gia không tranh đề bạt')}
// 4
{const np=G.np.new({n:'Tướng Thử',g:'nam',age:45,role:'quan'});np.st=np.st||{};np.st.vo=70;np.hp=80;np.tier=3;const muc=Object.keys(window.D.PROV)[0];let chet=0,thuong=0;
  for(let i=0;i<10;i++)BN_WQ.tuongKq({tnp:np.id,tuong:np.n,muc},'ha',true);out.push(`4. chủ tướng NPC hạ thành 10 lần: võ 70→${np.st.vo}, bậc 3→${np.tier}`);
  for(let i=0;i<200;i++){const n2=G.np.new({n:'Tướng '+i,g:'nam',age:45,role:'quan'});n2.hp=80;BN_WQ.tuongKq({tnp:n2.id,tuong:n2.n,muc},'dc',false);if(n2.dead!=null)chet++;else if(n2.hp<80)thuong++}
  out.push(`   thua dã chiến 200 tướng: tử trận ${chet}, bị thương ${thuong}`);if(!chet||!thuong)loi.push('tuongKq không có tác dụng')}
// 5
{const T=window.BN_TL;const f=T&&T.song().find(z=>(T.LOAI[z.loai]||{}).nh==='cuop');if(f&&BN_WLO){const p0=f.pow;let ha=0,len=0;for(let i=0;i<60;i++){f.pow=50;const o={id:'tc'+i,loai:'cuop',fz:f.id,muc:f.p,ng:40,chan:i%2,dg:{len:0,pts:[]}};
    try{BN_WLO.toi(o)}catch(e){loi.push('toi lỗi '+e.message)}if(f.pow<50)ha++;else if(f.pow>50)len++}f.pow=p0;
  out.push(`5. toán cướp tới nơi 60 lần: bị đánh đuổi ${ha}, cướp được ${len}`+(BN_WLO.toi?'':' (toi không xuất khẩu)'))}}
// 6
{let kid=null;try{kid=G.mkPerson({g:'nam',surname:h.surname,age:0,young:true,hh:h.hh});kid.parents=[h.id];if(!S().people.includes(kid))S().people.push(kid)}catch(er){loi.push('mkPerson '+er.message)}out.push('6. ghc: addKid '+(kid?'có':'không'));h.job='hiep';h.lv=3;h.away=h.away||{k:'jh',p:S().loc.p};
  let k=kid;if(!k){const kids=G.kidsOf(h);k=kids[kids.length-1]}
  if(k){k.born=S().t;k.flags=k.flags||{};delete k.flags.ghcSinh;const e=EV.find(x=>x.id==='ghc_con_sinh');out.push('   c = '+(e&&e.c(h,{})));await bamHet('ghc_con_sinh',h);
    for(const cach of ['theo','phai','tham','gui']){k.flags.ghKy=cach==='phai'?'x':undefined;await bamHet('ghc_con_lon',h,{kid:k.id,cach})}}else out.push('   không có con để thử');
  h.away=null;h.job='quan'}
// 7
{const e=EV.find(x=>x.id==='gh_dai_hoi');out.push('7. gh_dai_hoi: '+(e?'có, o '+typeof e.o:'không'));if(e){try{const L=e.o(h,{});const r=L[0].y(h);out.push('   thắng đại hội (độc hành): '+String(r).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,200));if(!/Minh chủ tặng|chính phái|chia cho|trung lập/.test(r))loi.push('đại hội chưa có thưởng theo phái')}catch(er){loi.push('đại hội lỗi '+er.message)}}}
out.push('Lỗi: '+(loi.length?loi.join(' | '):'không'));out.push('Lỗi console: '+(errs.length?errs.slice(0,6).join(' | '):'không'));
return out.join('\n')})()
