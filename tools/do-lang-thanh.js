// ĐO (d.1.5.119, Tin 42 mục 3, Tin 74): sự kiện nào còn kể chuyện làng khi nhà ở thành, hay kể phố phường khi nhà ở làng.
// node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/do-lang-thanh.js
// Cách đo: đặt nơi ở làng (t=0) rồi thành (t=2); với mỗi sự kiện ngẫu nhiên, gọi điều kiện c (bỏ qua tuổi, nghề) và lời kể x, nhãn lựa chọn; chữ còn sót sau bộ đổi chữ BN_DIA.doi thì ghi lại.
(async()=>{const G=BNTG,ad=G._adm,sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const h=S().people.find(p=>p.id===S().head);Object.assign(h,{tri:80,eq:70,mi:60,vo:60,suc:90,purse:99999});h.born=S().t-35*12;S().money=5e6;
const LANG=/(?<![\p{L}])(làng|xóm|lý trưởng|đình làng|hương ước|chợ quê|bờ ruộng|ra đồng|ruộng nhà|trâu nhà|cả làng|dân làng|thôn)(?![\p{L}])/iu;
const THANH=/(?<![\p{L}])(phố phường|phường|trong thành|kinh thành|ngõ phố|khu phố)(?![\p{L}])/iu;
const E=ad.EVENTS().filter(e=>!e.fixed&&!e.arc&&!/^(qtv_|qt_|pm_|pc_|tki_|wlo_|wq_|np_|w63_dis)/.test(e.id));
const loc0=Object.assign({},S().loc);const ket={thanh:[],lang:[],tran:[]};const rd=v=>String(v||'').replace(/<[^>]*>/g,' ');
const BO=/hàng xóm|xóm giềng|kinh thành/giu;const seen={thanh:new Set(),lang:new Set(),tran:new Set()};for(let vong=0;vong<6;vong++)for(const [noi,t,re] of [['thanh',2,LANG],['tran',1,LANG],['lang',0,THANH]]){S().loc.t=t;
 for(const e of E){let ok=true;try{if(typeof e.c==='function')ok=!!e.c(h,{})}catch(er){ok=true}if(!ok)continue;
  let x='',o='';const d={};try{x=rd(typeof e.x==='function'?e.x(h,d):e.x)}catch(er){continue}
  try{const L=typeof e.o==='function'?e.o(h,d):e.o;o=(L||[]).map(q=>rd(q&&q.l)).join(' / ')}catch(er){}
  const m=(x+' '+o).replace(BO,'').match(re);if(m&&!seen[noi].has(e.id)){seen[noi].add(e.id);ket[noi].push(e.id+' ['+m[1]+'] '+(x+' || '+o).replace(/\s+/g,' ').slice(0,180))}}}
Object.assign(S().loc,loc0);
window.__DO=ket;return 'Ở trấn còn chữ làng: '+ket.tran.length+'\n--- TRẤN\n'+ket.tran.join('\n')+'\nỞ thành còn chữ làng: '+ket.thanh.length+'\nỞ làng còn chữ phố: '+ket.lang.length+'\n--- THÀNH\n'+ket.thanh.join('\n')+'\n--- LÀNG\n'+ket.lang.join('\n')})()
