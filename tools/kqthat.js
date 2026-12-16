// DUYỆT KẾT QUẢ SỰ KIỆN CÓ THẬT KHÔNG (CLAUDE.md luật 0.20). Chạy: node tools/run.js "file:///.../admin.html?b=0&n=4" tools/kqthat.js
// Với mỗi sự kiện, mỗi lựa chọn, mỗi nhánh kết quả (f, y, n, yy, nn): chạy trên trạng thái sạch, so lời kết quả và dòng cộng trừ với trạng thái thật.
// Cờ: SUONG = lời kể nói có hệ quả mà không đổi gì; QH = dòng "Quan hệ với X" mà quan hệ thật không đổi; GIA = giá ghi bên lựa chọn khác tiền bị trừ; TRONG = nhánh không đổi gì và không hẹn gì.
(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(100);
const Q=new URLSearchParams(location.search);const B=+(Q.get('b')||0),NB=+(Q.get('n')||1);
const GOC=structuredClone(G.S());const E=ad.EVENTS();const mine=E.filter((e,i)=>i%NB===B).filter(e=>!Q.get('re')||new RegExp(Q.get('re')).test(e.id));
const strip=s=>String(s==null?'':s).replace(/<[^>]+>/g,' ').replace(/&[a-z]+;/g,' ').replace(/\s+/g,' ').trim();
const CLAIM=/(được thăng|được bổ|bổ nhiệm|bị cách chức|bị bắt|bị giam|bị phạt|bị đánh|bị thương|trúng|khỏi bệnh|hồi phục|lành hẳn|bình phục|đỗ|trượt|cưới|thành thân|kết duyên|nhận nuôi|mất mạng|qua đời|chết|tha bổng|trúng mánh|lãi|thua lỗ|vốn về|phát tài|kiếm được|thu về|nhận được|mất hết|mất sạch|thoát tội|bị tịch|bị đuổi|trục xuất|tiền thưởng|được thưởng|nộp phạt|đền bù|nhà gửi|trả lại|trả nợ|cho vay)/i;
const snap=()=>{const S=G.S();const h=S.people.find(p=>p.id===S.head);const hs=h?{'Danh vọng':h.fame,'Trí tuệ':h.tri,'Võ lực':h.vo,'Mị lực':h.mi,EQ:h.eq,'Sức khỏe':h.suc,'Tâm trạng':h.tam,'Thông thạo':h.m,'Túi riêng':h.purse,'Danh vọng gia tộc':S.fame,'Hưng thịnh':S.hung,'Ổn định':S.on}:{};const rel={};Object.values((S.np&&S.np.l)||{}).forEach(n=>rel[n.id]=[n.n,n.rel||0,n.on||0,n.oan||0]);
 return {hs,purse:(h&&h.purse)||0,money:S.money,fame:S.fame,hung:S.hung,on:S.on,np:S.people.length,live:S.people.filter(p=>p.dead==null).length,q:S.queue.length,sc:(S.sched||[]).length,npn:Object.keys(rel).length,rel,
  p:S.people.map(p=>[p.id,p.fame,p.tri,p.vo,p.mi,p.eq,p.suc,(p.cap||{}).suc,p.tam,p.m,p.purse,p.merit,p.lv,p.job,p.spouse,p.dead,p.left,JSON.stringify(p.habits),JSON.stringify(p.traits),p.degree,p.tuoc,p.liem,p.bonus,JSON.stringify(p.pre),JSON.stringify(p.away)].join('|')).join('~'),
  flags:JSON.stringify(S.people.map(p=>p.flags)),land:JSON.stringify(S.farm),biz:S.biz.length,hh:JSON.stringify(Object.values(S.hh||{}).map(x=>x.money)),tr:JSON.stringify(S.trips),prj:JSON.stringify(S.proj||''),war:JSON.stringify(S.war||''),ev:JSON.stringify(S.evn||''),cool:Object.keys(S.cool||{}).length}};
const doi=(a,b)=>{const d=[];for(const k in a){if(k==='rel'||k==='hs')continue;if(JSON.stringify(a[k])!==JSON.stringify(b[k]))d.push(k)}return d};
const out=[];const tk={};let chay=0,loi=0;const t0=Date.now();
const NH=['f','y','n','yy','nn'];
for(const e of mine){if(Date.now()-t0>520000)break;
 for(let oi=0;oi<8;oi++){let thieu=false;
  for(const br of NH){
   ad.setS(structuredClone(GOC));ad.closeModal();const S=G.S();S.t=700;S.money=5e6;S.fame=3000;S.queue=[];S.sched=[];S.war=null;S.np=S.np||{n:0,l:{}};
   const h=S.people.find(p=>p.id===S.head);Object.assign(h,{born:S.t-((e.age&&e.age[0]+Math.min(12,(e.age[1]-e.age[0])/2))||36)*12,job:((e.job&&window.D.JOBS[e.job[0]])?e.job[0]:'none'),lv:e.lv||2,g:e.g||'nam',suc:80,tam:55,m:60,tri:75,vo:70,mi:65,eq:70,fame:200,purse:50000,flags:{},seen:{},away:null});if(h.job==='quan')h.lv=3;
   let d={},o,opt,kq;try{if(typeof e.x==='function')e.x(h,d);o=typeof e.o==='function'?e.o(h,d):e.o}catch(x){break}
   if(!Array.isArray(o)||oi>=o.length){thieu=true;break}opt=o[oi];if(!opt||!opt[br]||typeof opt[br]!=='function')continue;if(opt.go)continue;if(typeof opt.c==='function'){let ok=true;try{ok=!!opt.c(h,d)}catch(x){}if(!ok)continue} /* d.1.5.112: lựa chọn bị ẩn thì người chơi không chọn được, không thử */
   const a=snap();let money0=S.money;chay++;
   try{kq=opt[br](h,d)}catch(x){loi++;out.push('LOI | '+e.id+'#'+(oi+1)+br+' | '+String(opt.l||'').replace(/<[^>]+>/g,'').slice(0,50)+' | '+String(x&&x.message||x).slice(0,160));continue}
   ad.closeModal();const b=snap();const txt=strip(kq);const dd=doi(a,b);const moneyD=b.money-a.money;
   const lines=[...String(kq).matchAll(/class="(?:up|down)">([^<]+)</g)].map(m=>m[1]);
   const rot=dd.filter(k=>!['q','sc','ev','cool'].includes(k));const hen=(b.q!==a.q||b.sc!==a.sc);
   const cf=[];const nhan=e.id+'#'+(oi+1)+br;
   /* QH: dòng quan hệ mà sổ không đổi */
   for(const ln of lines){const m=ln.match(/^Quan hệ với (.+?) ([+−-]\d+)/);if(!m)continue;const ten=m[1].trim();const id=Object.keys(b.rel).find(k=>b.rel[k][0]===ten);const an=id&&a.rel[id];const bn=id&&b.rel[id];
     const doiRel=bn&&an?(bn[1]!==an[1]||bn[2]!==an[2]||bn[3]!==an[3]):true;
     /* họ khác: engine tự thêm dòng và đổi thật qua RELTR, bỏ qua nếu tên không phải người trong sổ NPC */
     if(id&&!doiRel)cf.push('QH');}
   {const tong={};for(const ln of lines){const m=ln.match(/^(Danh vọng gia tộc|Danh vọng|Trí tuệ|Võ lực|Mị lực|EQ|Sức khỏe|Tâm trạng|Thông thạo|Túi riêng|Hưng thịnh|Ổn định) ([+−-]?[0-9]+(?:[.,][0-9]+)?)[ ]*$/);if(!m)continue;tong[m[1]]=(tong[m[1]]||0)+parseFloat(m[2].replace('−','-').replace(',','.'))}
    for(const k in tong){const that=(b.hs[k]||0)-(a.hs[k]||0);if(Math.abs(tong[k]-that)>1.01)cf.push('CHENH:'+k+' hiện '+Math.round(tong[k]*10)/10+' thật '+Math.round(that*10)/10)}
    /* thay đổi thật mà không có dòng nào: ẩn */
    for(const k of ['Danh vọng','Trí tuệ','Võ lực','Mị lực','EQ','Sức khỏe','Tâm trạng','Danh vọng gia tộc']){const that=(b.hs[k]||0)-(a.hs[k]||0);if(Math.abs(that)>=3&&tong[k]==null&&lines.length)cf.push('AN:'+k+' thật '+Math.round(that*10)/10)}}
   {const tienD=v=>(+(v.match(/([0-9]+) bạc/)||[0,0])[1])*1000+(+(v.match(/([0-9]+) đồng/)||[0,0])[1]);const congQ=lines.filter(l=>/^Công quỹ [+−-]/.test(l)&&!/vàng/.test(l)).reduce((t,l)=>t+(/^Công quỹ \+/.test(l)?1:-1)*tienD(l),0);const mm=lines.map(l=>l.match(/^(Công quỹ|Quỹ hộ|Tiền riêng|Tiền) ([+−-])[ ]*((?:[0-9]+ vàng ?)?(?:[0-9]+ bạc ?)?(?:[0-9]+ đồng)?)[ ]*$/)).find(Boolean);if(mm){const tok=mm[3];if(!/vàng/.test(tok)){const hien=congQ;if(mm[1]==='Công quỹ'&&Math.abs(hien-moneyD)>2)cf.push('CHENHTIEN: hiện '+hien+' thật '+Math.round(moneyD))}}}
   for(const ln of lines){const m=ln.match(/^Quan hệ với (.+?) ([+−-][0-9]+)/);if(!m)continue;const ten=m[1].trim();if(/^họ |Gia$| Gia$|phái|Phái|bang|Bang|hội|Hội|trại|Trại|thế lực|nước/.test(ten))continue;if(!Object.values(b.rel).some(x=>x[0]===ten))cf.push('MA')}
   /* GIA: giá ghi trong nhãn lựa chọn */
   const nl=String(opt.l||'');const gm=nl.match(/\(([^()]*(?:vàng|bạc|đồng)[^()]*)\)/);
   if(gm&&moneyD<0&&br!=='n'&&br!=='nn'&&!/Không giữ được đất/.test(txt)/* d.1.5.139: sự kiện mua đất chỉ ra cho nhà giữ được đất (LANDGIVE); chạy ép ở nhà thường thì bán lại nên tiền lệch */){const real=G.fmtMoney(-moneyD);if(!gm[1].includes(real)&&!real.includes(gm[1])&&!lines.some(l=>/^(Công quỹ|Quỹ hộ|Tiền riêng) [−-]/.test(l)&&l.includes(gm[1]))){const nu=Math.abs(moneyD);cf.push('GIA')}}
   if(gm&&moneyD>=0&&!hen&&br==='f'&&!/xin|nhờ|mượn/i.test(nl)&&b.money===a.money&&b.purse>=a.purse)cf.push('GIA0'); /* d.1.5.113: trả bằng túi riêng cũng là trả tiền */
   /* SUONG và TRONG */
   if(!rot.length&&!hen&&!lines.length){if(CLAIM.test(txt)&&txt.length>20)cf.push('SUONG');else if(txt.length>0)cf.push('TRONG')}
   if(cf.length){for(const c of cf){tk[c]=(tk[c]||0)+1;if((tk[c+'_m']=(tk[c+'_m']||0)+1)<=(+Q.get('m')||40))out.push(c+' | '+nhan+' | '+String(nl).replace(/<[^>]+>/g,'').slice(0,60)+' | '+txt.slice(0,170)+(lines.length?' || '+lines.join('; ').slice(0,80):''))}}
 }
 if(thieu)break}
}
return 'KQ::'+JSON.stringify({b:B,n:NB,sk:mine.length,chay,loi,dem:tk,giay:Math.round((Date.now()-t0)/1000)})+'\n'+out.join('\n')})()
